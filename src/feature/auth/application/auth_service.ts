import {
  BadGatewayException,
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from './user_service';
import { EncryptExt } from '../../../shared/utils/extension/encrypt_ext';
import { RegisterUserRequest } from '../domain/model/request/register_user_request';
import { UserEntity } from '../domain/model/entities/user_entity';
import { UserResponse } from '../domain/model/response/user_response';
import { jwtConstants } from '../../../shared/constant/variable';
import { UserRole } from '../domain/model/enum/user_role';
import { UserStatus } from '../domain/model/entities/enum';
import * as bcrypt from 'bcrypt';
import * as nodemailer from 'nodemailer';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UserService,
    private jwtService: JwtService,
  ) {}

  async login(
    email: string,
    password: string,
  ): Promise<{ access_token: string; user: UserEntity }> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new NotFoundException("Email doesn't exist");
    }

    const match = await EncryptExt.comparePassword(
      password,
      user.password ?? '',
    );
    if (!match) {
      throw new UnauthorizedException('Invalid password');
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      access_token: await this.jwtService.signAsync(payload, {
        secret: process.env.JWT_SECRET,
      }),
      user: user,
    };
  }

  async loginAdmin(
    email: string,
    password: string,
  ): Promise<{ access_token: string; user: UserEntity }> {
    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new NotFoundException("Email doesn't exist");
    }

    const match = await EncryptExt.comparePassword(
      password,
      user.password ?? '',
    );

    if (!match) {
      throw new UnauthorizedException('Invalid password');
    }

    if (user.role !== 'admin') {
      throw new ForbiddenException('Access denied. Admin privileges required.');
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    return {
      access_token: await this.jwtService.signAsync(payload, {
        secret: process.env.JWT_SECRET,
      }),
      user,
    };
  }

  async register(data: RegisterUserRequest) {
    if (!data.email) throw new BadRequestException('Email field is required');

    const existsEmail = await this.usersService.findByEmail(data.email);
    if (existsEmail) throw new ConflictException('Email already exists');

    const user = await this.usersService.create({
      ...data,
      isActive: data.isActive ?? UserStatus.INACTIVE,
    });

    if (!user) {
      throw new BadGatewayException('Error Creating User');
    }

    return {
      access_token: await this.jwtService.signAsync(user.toMap, {
        secret: process.env.JWT_SECRET,
      }),
      user: user,
    };
  }

  async registerViaAdmin(data: RegisterUserRequest) {
    if (!data.email) {
      throw new BadRequestException('Email field is required');
    }

    const existsEmail = await this.usersService.findByEmail(data.email);
    if (existsEmail) throw new NotFoundException('Email already exists');

    const user = await this.usersService.create({
      email: data.email,
      password: data.password,
      phone: data.phone,
      name: data.name,
      role: data.role ?? UserRole.USER,
      isActive: UserStatus.ACTIVE,
    });

    if (!user) {
      throw new BadGatewayException('Error Creating User');
    }

    return {
      access_token: await this.jwtService.signAsync(user.toMap, {
        secret: process.env.JWT_SECRET,
      }),
      user,
    };
  }

  // async requestResetPassword(email: string) {
  //   const user = await this.usersService.findByEmail(email);

  //   if (!user) {
  //     return { message: 'If email exists, reset link sent' };
  //   }

  //   const token = await this.jwtService.signAsync(
  //     { id: user.id },
  //     {
  //       secret: process.env.JWT_SECRET,
  //       expiresIn: '15m',
  //     },
  //   );

  //   const expiredAt = new Date(Date.now() + 15 * 60 * 1000);

  //   await this.usersService.saveResetToken(user.id, token, expiredAt);

  //   return { message: 'If email exists, reset link sent' };
  // }

  // async resetPassword(token: string, newPassword: string) {
  //   try {
  //     await this.jwtService.verifyAsync(token, {
  //       secret: process.env.JWT_SECRET,
  //     });
  //   } catch {
  //     throw new BadRequestException('Invalid or expired token');
  //   }

  //   const user = await this.usersService.findByResetToken(token);
  //   if (!user) throw new NotFoundException('Invalid token');

  //   if (
  //     !user.reset_password_expired_at ||
  //     user.reset_password_expired_at < new Date()
  //   ) {
  //     throw new BadRequestException('Token expired');
  //   }

  //   user.password = await EncryptExt.hashPassword(newPassword);
  //   user.reset_password_token = undefined;
  //   user.reset_password_expired_at = undefined;

  //   await this.usersService.save(user);

  //   return { message: 'Password reset successfully' };
  // }

  async saveUserSignature(userId: number, signatureBase64: string) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException('User tidak ditemukan');

    const dir = path.join(process.cwd(), 'public/uploads/signatures');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const fileName = `user_${userId}_${Date.now()}.png`;
    const filePath = path.join(dir, fileName);

    const base64Data = signatureBase64.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(filePath, base64Data, 'base64');

    user.signature = `uploads/signatures/${fileName}`;
    user.isActive = UserStatus.ACTIVE;

    return this.usersService.save(user);
  }
  async requestResetPasswordByEmail(email: string) {
    if (!email || email.trim() === '') {
      throw new BadRequestException('Email tidak boleh kosong');
    }

    const user = await this.usersService.findByEmail(email.trim());
    if (!user) {
      return {
        message: 'Jika email terdaftar, link reset password sudah dikirim',
      };
    }

    const token = await this.jwtService.signAsync(
      { id: user.id },
      { secret: process.env.JWT_SECRET, expiresIn: '15m' },
    );

    const expiredAt = new Date(Date.now() + 15 * 60 * 1000);
    await this.usersService.saveResetToken(user.id, token, expiredAt);

    await this.sendResetEmail(user.email!, token);

    return {
      message: 'Jika email terdaftar, link reset password sudah dikirim',
    };
  }

  async resetPassword(token: string, newPassword: string) {
    try {
      await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });
    } catch {
      throw new BadRequestException('Token tidak valid atau sudah kadaluarsa');
    }

    const user = await this.usersService.findByResetToken(token);
    if (!user) throw new NotFoundException('Token tidak valid');

    if (
      !user.reset_password_expired_at ||
      user.reset_password_expired_at < new Date()
    ) {
      throw new BadRequestException('Token sudah kadaluarsa');
    }

    user.password = await bcrypt.hash(newPassword, 10);
    user.reset_password_token = undefined;
    user.reset_password_expired_at = undefined;

    return this.usersService.save(user);
  }

  private async sendResetEmail(email: string, token: string) {
    if (!email || email.trim() === '') {
      console.warn('Email kosong, tidak dikirim');
      return;
    }

    try {
     
      const transporter = nodemailer.createTransport({
        host: process.env.HOST_EMAIL,
        port: Number(process.env.PORT_IMAP),
        secure: true, 
        auth: {
          user: process.env.USERNAME_EMAIL,
          pass: process.env.PASSWORD_EMAIL,
        },
        tls: { rejectUnauthorized: false },
        logger: true,
        debug: true,
      });

      const verify = await transporter.verify();

      const resetLink = `${process.env.FRONTEND_URL}/auth/reset-password?token=${token}`;

      const info = await transporter.sendMail({
        from: `"Pilates Support" <${process.env.USERNAME_EMAIL}>`,
        to: email,
        subject: 'Reset Password Pilates',
        html: `<p>Klik link berikut untuk reset password (berlaku 15 menit):</p>
               <a href="${resetLink}">${resetLink}</a>`,
      });

    } catch (error) {
      console.error('Gagal kirim email reset password:', error);
      throw new BadRequestException('Gagal mengirim email reset password');
    }
  }
}
