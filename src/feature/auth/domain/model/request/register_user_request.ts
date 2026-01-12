import {
  IsString,
  MinLength,
  IsOptional,
  IsEnum,
  IsBoolean,
} from 'class-validator';
import { UserRole } from '../enum/user_role';

export class RegisterUserRequest {
  // @IsString()
  @MinLength(2)
  name: string;

  @IsString()
  phone: string;

  @IsString()
  @MinLength(4)
  email: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsBoolean()
  isActive: boolean;
  
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
