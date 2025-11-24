import {
  IsString,
  IsInt,
  IsNumber,
  IsOptional,
  Min,
  Max,
} from 'class-validator';

export class PackageRequest {
  @IsString()
  name: string;

  @IsInt()
  @Min(1)
  validity: number; 

  @IsInt()
  @Min(0)
  @IsOptional()
  total_sold?: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @IsOptional()
  revenue?: number;

  @IsInt()
  @Min(0)
  credit: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(100)
  @IsOptional()
  discount?: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  active_package_member?: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  expired_package_member?: number;
}
