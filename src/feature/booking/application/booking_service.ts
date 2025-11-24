import { BadRequestException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { CreditEntity } from "src/feature/credits/domain/model/entities/credits_entity";
import { ClassEntity } from "src/feature/timetables/domain/model/entities/timetables_entity";
import { Repository } from "typeorm";
import { BookingClassEntity } from "../domain/model/entities/booking_entity";
import { TIMETABLES_REPOSITORY, TimetablesRepository } from "src/feature/timetables/domain/repository/timetables_repository";
import { CREDITS_REPOSITORY, CreditsRepository } from "src/feature/credits/domain/repository/credits_repository";
import { BOOKING_CLASS_REPOSITORY, BookingClassRepository } from "../domain/repository/booking_repository";

@Injectable()
export class BookingClassService {
  constructor(
    @Inject(TIMETABLES_REPOSITORY)
    private readonly classRepo: TimetablesRepository,

    @Inject(CREDITS_REPOSITORY)
    private readonly creditRepo: CreditsRepository,

    @Inject(BOOKING_CLASS_REPOSITORY)
    private readonly bookingRepo: BookingClassRepository,
    
  ) {}

    async bookClass(userId: number, classId: number) {
    const kelas = await this.classRepo.findById(classId);
    if (!kelas) throw new NotFoundException('Class not found');

    const creditNeed = Number(kelas.credit_required);

    // const credit = await this.creditRepo.findByUserActive(userId);
    // if (!credit) throw new BadRequestException('User has no active credits');

    // if (credit.remaining_credit < creditNeed) {
    //   throw new BadRequestException('Credit not enough');
    // }

    // const exist = await this.bookingRepo.findUserBookingInClass(userId, classId);
    // if (exist) throw new BadRequestException('Already booked');

    // credit.remaining_credit -= creditNeed;
    // await this.creditRepo.save(credit);

    const booking = this.bookingRepo.create({
      // user: credit.user, 
      class: kelas,      
    });

    await this.bookingRepo.save(booking);

    return {
      message: 'Booking success',
      // remaining_credit: credit.remaining_credit,
      class: kelas,
    };
  }
}

