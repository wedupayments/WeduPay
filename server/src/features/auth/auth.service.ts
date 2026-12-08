import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../lib/prisma/prisma.service';
import { Prisma, Role } from '../../generated/prisma/client';
import { RegisterInput, LoginInput } from './auth.schema';
import * as crypto from 'crypto';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwt: JwtService,
        private readonly config: ConfigService,
    ) {}

    // Register a new user with role-specific nested profile creation.
    async register(input: RegisterInput) {
        // 12 rounds is the minimum bcrypt salt rounds per your project standards —
    // higher = slower to crack, but also slower to compute. 12 is the floor for fintech-grade security.
        const passwordHash = await bcrypt.hash(input.password, 12);

        try {
            const user = await this.prisma.user.create({
                data: {
                    email: input.email,
                    passwordHash,
                    role: input.role,
                    // input.role narrows the TS type here — inside each branch, TypeScript
                    // knows exactly which fields exist on `input` because of the discriminated union in auth.schema.ts
                    ...(input.role === "STUDENT"
                        ? {
                            // Nested create: Prisma inserts the User row AND the StudentProfile row
                        // in a single atomic operation. If either insert fails, both roll back —
                        // no need for an explicit $transaction() for a simple parent+child write like this.
                        studentProfile: {
                            create: {
                                studentId: input.studentId,
                            name: input.name,
                            program: input.program,
                            node: input.node,
                            // These are NEVER taken from client input — a registering student
                            // shouldn't be able to set their own balance or status.
                            status: 'active', // system-assigned, not client input
                            balanceDue: 0, // never trust the client for this
                            },
                        },
                        }
                : {
                    merchantProfile: {
                        create: {
                            merchantId: input.merchantId,
                            name: input.name,
                            node: input.node,
                        },
                    },
                }),
            },
            // Pull the nested profile back so the caller gets the full picture in one response
            include: {studentProfile: true, merchantProfile: true },
            });
            // Never let passwordHash leave this function — strip it before returning.
            const {passwordHash: _omit, ...safeUser} = user;
            return safeUser;
        } catch (err) {
            // P2002 = Prisma's "unique constraint violated" error code.
            // We let the DB catch the duplicate instead of doing a findUnique-then-create check first,
            // because that check-then-act pattern has a race condition: two simultaneous
            // registrations with the same email could both pass the check before either writes.
            if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002') {
                throw new ConflictException('Email already registered');
            }
            throw err;
        }
    }

    // credential check
    async login(input: LoginInput) {
        const user = await this.prisma.user.findUnique({where: { email: input.email }});
        // Same generic message whether the email doesn't or the password is wrong -
        // distinguishing the two would let the attacker enumerate which emails are registered.
        const invalidCredentials = () => new UnauthorizedException('Invalid email or password');

        if (!user) throw invalidCredentials(); // if user is invalid

        const passwordValid = await bcrypt.compare(input.password, user.passwordHash);
        if(!passwordValid) throw invalidCredentials();

        return this.issueTokens(user.id, user.role);
    }

    // hasToken method
    private hashToken(rawToken: string): string {
        return crypto.createHash('sha256').update(rawToken).digest('hex');
    }

    private async issueTokens(userId: string, role: Role) {
        const payload = { sub: userId, role, jti: crypto.randomUUID() };

        // Two separate signAsync calls, two separate secrets/expiries pulled from .env via ConfigService.
        // Access tokens are short-lived and sent on every request; refresh tokens are long-lived
        // and only used to mint new access tokens — hence the different secret, so leaking one
        // key's usage doesn't compromise the other token type.
        const accessToken = await this.jwt.signAsync(payload, {
            secret: this.config.get('JWT_ACCESS_SECRET'),
            expiresIn: this.config.get('JWT_ACCESS_EXPIRES_IN'),
        });

        const refreshToken = await this.jwt.signAsync(payload, {
            secret: this.config.get('JWT_REFRESH_SECRET'),
            expiresIn: this.config.get('JWT_REFRESH_EXPIRES_IN')
        })

        // Decode (not verify — we just signed it, we trust it) to pull the real expiry timestamp
        // out of the token itself, rather than re-implementing "7d" → milliseconds parsing by hand.
        const { exp } = this.jwt.decode(refreshToken) as { exp: number };

        await this.prisma.refreshToken.create({
            data: {
                userId,
                // Never store the raw refresh token - same principle as passwordHash
                tokenHash: this.hashToken(refreshToken),
                expiresAt: new Date(exp * 1000), // JWT exp is in seconds; Date wants milliseconds
            },
        });

        return { accessToken, refreshToken };
    }

    async refresh(rawToken: string) {
        let payload: { sub: string; role: Role };
        try {
            // verifyAsync checks both the signature AND expiry against JWT_REFRESH_SECRET —
            // this rejects a tampered or expired token before we even query the DB.
            payload = await this.jwt.verifyAsync(rawToken, {
                secret: this.config.get('JWT_REFRESH_SECRET'),
            });
        } catch {
            throw new UnauthorizedException('Invalid refresh token');
        }

        const match = await this.prisma.refreshToken.findUnique({
            where: { tokenHash: this.hashToken(rawToken) },
        });


        if (!match || match.revokedAt || match.expiresAt < new Date()) {
            throw new UnauthorizedException('Invalid refresh token');
        }

        // Rotation: the old token is revoked the moment it's used, so it can't be replayed.
        await this.prisma.refreshToken.update({
            where: { id: match.id },
            data: { revokedAt: new Date() },
        });

        return this.issueTokens(payload.sub, payload.role);
    }

    async logout(rawToken: string) {
        const match = await this.prisma.refreshToken.findUnique({
            where: { tokenHash: this.hashToken(rawToken) },
        });

        if (match && !match.revokedAt) {
            await this.prisma.refreshToken.update({
            where: { id: match.id },
            data: { revokedAt: new Date() },
            });
        // No error if no match — logging out of an already-invalid session is a no-op, not a failure.
        }
    }
}