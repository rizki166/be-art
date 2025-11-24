import { AuthService } from '../../application/auth_service';
import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';

@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @HttpCode(HttpStatus.OK)
  @Post('register')
  async register(@Body() signInDto: Record<string, any>) {
    const result = await this.authService.register({
      username: signInDto.username ?? null,
      email: signInDto.email,
      password: signInDto.password,
      role: signInDto.role ?? null,
    });

    return result;
  }
}
