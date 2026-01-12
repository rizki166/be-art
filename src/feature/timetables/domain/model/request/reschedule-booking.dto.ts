import { IsNumber, IsString } from 'class-validator';

export class RescheduleBookingDto {
  @IsNumber()
  new_class_id: number;

  @IsString()
  reason: string;
}
