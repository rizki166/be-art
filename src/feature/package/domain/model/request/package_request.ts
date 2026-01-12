import {
  IsString,
  IsInt,
  IsNumber,
  IsOptional,
  Min,
  Max,
  IsEnum,
} from 'class-validator';
import { DiscountType, PackageStatus } from '../entities/package_entity';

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
}
