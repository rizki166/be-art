import {
  IsString,
  IsInt,
  IsNumber,
  IsOptional,
  Min,
  IsEnum,
  ArrayNotEmpty,
  ArrayUnique,
  IsBoolean,
} from 'class-validator';
import {
  CreditScheme,
  DiscountType,
  PackageStatus,
} from '../entities/package_entity';

export class PackageRequest {
  @IsString()
  name: string;

  @IsInt()
  @Min(1)
  validity: number;

  @IsInt()
  @Min(0)
  credit: number;

  @IsNumber()
  @Min(0)
  price: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  discount?: number;

  @IsOptional()
  @Min(0)
  final_price?: number;

  @IsEnum(DiscountType)
  discount_type: DiscountType;

  @IsEnum(PackageStatus)
  @IsOptional()
  status?: PackageStatus;

  @ArrayNotEmpty({ message: 'allowedClassIds tidak boleh kosong' })
  @ArrayUnique({ message: 'allowedClassIds tidak boleh duplikat' })
  allowedClassIds: number[];

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  typePackage?: string;

  @IsString()
  @IsOptional()
  instructorLevel?: string;

  @IsBoolean()
  @IsOptional()
  is_trial?: boolean;

  @IsEnum(CreditScheme)
  @IsOptional()
  creditScheme?: CreditScheme;
}
