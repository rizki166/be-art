import {
  IsString,
  IsInt,
  IsOptional,
  IsNumber,
  IsEmail,
  Length,
  Matches,
} from 'class-validator';

export class CreatePaymentRequest {
  @IsInt()
  package_id: number;

  @IsString()
  payment_method: string;

  @IsString()
  @IsOptional()
  name_in_card?: string;

  @IsString()
  @IsOptional()
  @Matches(/^\d+$/, { message: 'Card number must be numeric' })
  card_number?: string;

  @IsString()
  @IsOptional()
  @Matches(/^\d{2}\/\d{2}$/, {
    message: 'Card expired must be in MM/YY format',
  })
  card_expired?: string;

  @IsString()
  @IsOptional()
  @Length(3, 4, { message: 'CVV/CVC must be 3-4 digits' })
  cvv_cvc?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @IsOptional()
  phone_number?: string;

  @IsNumber()
  @IsOptional()
  total_price?: number;

  @IsNumber()
  @IsOptional()
  created_by_admin?: number;
}
