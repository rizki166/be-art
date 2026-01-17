import {
  IsString,
  IsInt,
  IsOptional,
  IsNumber,
  IsEmail,
  Length,
  Matches,
  IsDateString,
} from 'class-validator';

export class CreateTimetablesRequest {
  @IsString()
  name_class: string;

  @IsString()
  type_class: string;

  @IsString()
  instructor: string;

  @IsNumber()
  duration: number;

  @IsNumber()
  capacity: number;

  @IsNumber()
  credit_required: number;

  @IsString()
  instructorLevel: string;

  @IsDateString()
  date: string;
  @IsString()
  status: string;
}
