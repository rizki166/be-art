import { BookingClassEntity } from '../model/entities/booking_entity';

export const BOOKING_CLASS_REPOSITORY = 'BOOKING_CLASS_REPOSITORY';

export interface BookingClassRepository {
  findAll(): Promise<BookingClassEntity[]>;
  findById(id: number): Promise<BookingClassEntity | null>;
  findByUserId(userId: number): Promise<BookingClassEntity[]>;
  findByClassId(classId: number): Promise<BookingClassEntity[]>;
  findUserBookingInClass(
    userId: number,
    classId: number,
  ): Promise<BookingClassEntity | null>;
  findUserUpcomingClasses(userId: number): Promise<BookingClassEntity[]>;
  // cancelClassfromUser(userId: number, classId: number): Promise<void>;
  findUserHistoryClasses(userId: number): Promise<BookingClassEntity[]>;
  findAllClassBookingUser(userId: number): Promise<BookingClassEntity[]>;
  create(data: Partial<BookingClassEntity>): BookingClassEntity;
  save(entity: BookingClassEntity): Promise<BookingClassEntity>;
  removeById(id: number): Promise<void>;
  update(
    id: number,
    data: Partial<BookingClassEntity>,
  ): Promise<BookingClassEntity>;

  
}
