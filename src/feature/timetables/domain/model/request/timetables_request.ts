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

  @IsString()
  duration: string;

  @IsString()
  capacity: string;

  @IsString()
  credit_required: string;

  @IsDateString()
  date: string;
  @IsString()
  status: string;
}
