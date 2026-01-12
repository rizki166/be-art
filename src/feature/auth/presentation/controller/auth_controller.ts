import { AuthService } from '../../application/auth_service';
import {
  Body,
  Controller,
  Post,
  HttpCode,
  HttpStatus,
  UseGuards,
  Param,
  BadRequestException,
  Req,
} from '@nestjs/common';
import { AuthGuard } from '../guard/auth_guard';
import { AdminGuard } from '../guard/admin_guard';
import { RegisterUserRequest } from '../../domain/model/request/register_user_request';
import { UserRole } from '../../domain/model/enum/user_role';
import {
  RequestResetPasswordDto,
  ResetPasswordDto,
} from '../../domain/model/request/reset_password_request';
// import { UserRole } from '../domain/model/user_role'; // Pastikan import enum UserRole jika diperlukan
// import { RegisterUserRequest } from '../domain/model/request/register_user_request'; // Pastikan tipe ini sudah sesuai

@Controller('api/auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login-admin')
  async loginAdmin(@Body() body: { email: string; password: string }) {
    return this.authService.loginAdmin(body.email, body.password);
  }
  @Post('register')
  async register(@Body() signInDto: RegisterUserRequest) {
    const role = signInDto.role || UserRole.USER;

    const result = await this.authService.register({
      name: signInDto.name,
      phone: signInDto.phone,
      email: signInDto.email,
      password: signInDto.password,
      role: role,
    });
    console.log(result);

    return result;
  }

  @UseGuards(AuthGuard, AdminGuard)
  @HttpCode(HttpStatus.OK)
  @Post('register-via-admin')
  async registerViaAdmin(@Body() signInDto: RegisterUserRequest) {
    const role = signInDto.role || UserRole.USER;
    const result = await this.authService.registerViaAdmin({
      email: signInDto.email,
      name: signInDto.name,
      password: signInDto.password,
      phone: signInDto.phone,
      role: role,
    });
    return result;
  }

  @Post('request-reset-password')
  requestReset(@Body() dto: RequestResetPasswordDto) {
    return this.authService.requestResetPassword(dto.email);
  }

  @Post('reset-password')
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto.token, dto.newPassword);
  }

  @UseGuards(AuthGuard)
  @Post('signature')
  async saveSignature(
    @Req() req, 
    @Body() body: { signature: string },
  ) {
    const userId = req.user.id; 

    if (!body.signature) throw new BadRequestException('TTD wajib diisi');

    const user = await this.authService.saveUserSignature(
      userId,
      body.signature,
    );

    return { message: 'Tanda tangan tersimpan, user aktif', user };
  }
}
