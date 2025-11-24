import { IsString, MinLength, IsOptional, IsEnum } from 'class-validator';
import { UserRole } from '../enum/user_role';

export class RegisterUserRequest {
  // @IsString()
  // @MinLength(2)
  // name: string;

  @IsString()
  @MinLength(4)
  email: string;
  @IsString()
  @MinLength(4)
  username: string;

  @IsString()
  @MinLength(6)
  password: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
