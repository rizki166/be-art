import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsOptional,
  IsString,
} from "class-validator";

export class CreateNewsDto {
  @IsString()
  slug!: string;

  @IsString()
  title!: string;

  @IsString()
  category!: string;

  @IsString()
  description!: string;

  @IsString()
  content!: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsString()
  author!: string;

  @IsString()
  seoTitle!: string;

  @IsString()
  seoDescription!: string;

  @IsArray()
  @IsString({ each: true })
  keywords!: string[];

  @IsString()
  readTime!: string;

  @IsBoolean()
  isPublished!: boolean;

  @IsOptional()
  @IsDateString()
  publishedAt?: Date;
}
