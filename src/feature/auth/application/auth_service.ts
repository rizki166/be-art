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

    const user = await this.usersService.create(data);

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
      // phone: data.phone,
      // name: data.name,
      role: data.role ?? UserRole.USER,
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
}
