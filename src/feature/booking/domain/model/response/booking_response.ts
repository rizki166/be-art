import { UserEntity } from 'src/feature/auth/domain/model/entities/user_entity';
import { BookingClassEntity } from '../entities/booking_entity';
import { ClassEntity } from 'src/feature/timetables/domain/model/entities/timetables_entity';

export class BookClassResponse {
  booking_id: number;
  status: string;

  class: {
    id: number;
    name_class: string;
    instructor: string;
    date: Date;
    credit_required: number;
  };

  user: {
    id: number;
    name?: string;
  };

  credit: {
    before: number;
    used: number;
    remaining: number;
  };

  created_at: Date;

  constructor(
    booking: BookingClassEntity,
    user: UserEntity,
    kelas: ClassEntity,
    creditBefore: number,
    creditUsed: number,
    creditRemaining: number,
  ) {
    this.booking_id = booking.id;

    this.class = {
      id: kelas.id,
      name_class: kelas.name_class,
      instructor: kelas.instructor,
      date: kelas.date,
      credit_required: Number(kelas.credit_required),
    };

    this.user = {
      id: user.id,
      name: user.name,
    };

    this.credit = {
      before: creditBefore,
      used: creditUsed,
      remaining: creditRemaining,
    };

    this.created_at = booking.created_at;
  }
}
