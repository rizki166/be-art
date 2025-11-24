import { IsInt, IsOptional, IsDateString } from 'class-validator';

export class CreateCreditRequest {
  @IsInt()
  user_id: number;

  @IsInt()
  package_id: number;

  @IsOptional()
  @IsInt()
  total_credit?: number;

  @IsOptional()
  @IsInt()
  remaining_credit?: number;

  @IsOptional()
  @IsDateString()
  expired_at?: string;
}
