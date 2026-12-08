import { Body, Controller, Post, UsePipes } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { ZodValidationPipe } from "../../lib/pipes/zod-validation.pipe";
import { LoginInput, loginSchema, RegisterInput, registerSchema } from "./auth.schema";


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    @UsePipes(new ZodValidationPipe(registerSchema))
    register(@Body() body: RegisterInput) {
        return this.authService.register(body);
    }

    @Post('login')
    @UsePipes(new ZodValidationPipe(loginSchema))
    login(@Body() body: LoginInput) {
        return this.authService.login(body);
    }

    @Post('refresh')
    refresh(@Body('refreshToken') refreshToken: string) {
        return this.authService.refresh(refreshToken);
    }

    @Post('logout')
    logout(@Body('refreshToken') refreshToken: string) {
        return this.authService.logout(refreshToken);
    }
}