import {
  IsString,
  MinLength,
  IsOptional,
  IsEnum,
  IsBoolean,
} from 'class-validator';
import { UserRole } from '../enum/user_role';
import { UserStatus } from '../entities/enum';

export class RegisterUserRequest {
  @MinLength(2)
  name: string;

  @IsString()
  phone: string;

  @IsString()
  @MinLength(4)
  email: string;

  @IsOptional()
  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsBoolean()
  @IsEnum(UserStatus)
  isActive?: UserStatus;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
