import { Body, Controller, HttpCode, HttpStatus, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserInput } from '../user/dto/create-user.input';
import { LoginInput, RefreshGuard, VerificationDTO } from '@faizudheen/shared';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService
    ){}

    @Post('register')
    async registerUser(@Body() input: CreateUserInput): Promise<VerificationDTO> {
        return this.authService.registerUser(input);
    }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async loginUser(@Body() input: LoginInput): Promise<VerificationDTO> {
        return this.authService.login(input.email, input.password);
    }

    @Post('send-otp-email')
    async sendOtpEmail(@Body() input: {email: string}){
        return this.authService.sendOTPVerificationEmail(input.email);
    }

    @Post('verify-otp')
    async verifyOtp(@Body() input: {email: string, otp: string}){
        return this.authService.verifyEmailOTP(input.email, input.otp);
    }

    @Post('reset-password')
    async resetPassword(@Body() input: {email: string, password: string}){
        return this.authService.resetPassword(input.email, input.password);
    }

    @Post('refresh-token')
    @UseGuards(RefreshGuard)
    async refreshToken(@Body() input: {refreshToken: string}){
        return this.authService.refreshToken(input.refreshToken);
    }
}
