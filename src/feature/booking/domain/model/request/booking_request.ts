import { IsInt, IsNotEmpty, IsString } from 'class-validator';

export class BookClassRequest {
  @IsInt()
  @IsNotEmpty()
  class_id: number;

  @IsString()
  @IsNotEmpty()
  status: string;
}
