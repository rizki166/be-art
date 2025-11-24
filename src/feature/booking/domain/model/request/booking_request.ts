import { IsInt, IsNotEmpty } from 'class-validator';

export class BookClassRequest {
  @IsInt()
  @IsNotEmpty()
  class_id: number;
}
