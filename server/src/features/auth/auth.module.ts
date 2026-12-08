import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { PrismaModule } from '../../lib/prisma/prisma.module';

@Module({
  imports: [
    PrismaModule,
    // No secret/signOptions here — issueTokens() passes secret + expiresIn explicitly
    // on every signAsync call (two different ones, for access vs refresh), so JwtModule
    // just needs to exist in the DI graph, not be pre-configured with a single default secret.
    JwtModule.register({}),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})

export class AuthModule {}