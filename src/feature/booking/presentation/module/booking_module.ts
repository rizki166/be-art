import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingClassEntity } from '../../domain/model/entities/booking_entity';
import { BookingClassController } from '../controllers/booking_controllers';
import { BookingClassRepositoryImpl } from '../../infrastructure/persitance/booking_repository_impl';
import { BOOKING_CLASS_REPOSITORY } from '../../domain/repository/booking_repository';
import { BookingClassService } from '../../application/booking_service';
import { TimetablesModule } from 'src/feature/timetables/presentation/module/timetables_module';
import { CreditModule } from 'src/feature/credits/presentation/module/credits_module';
import { BookingRescheduleHistoryEntity } from '../../domain/model/entities/reschedule_history';
import { PackageModule } from 'src/feature/package/presentation/module/package_module';
// import { PackageModule } from 'src/feature/package/presentation/module/package_module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      BookingClassEntity,
      BookingRescheduleHistoryEntity,
    ]),

    forwardRef(() => TimetablesModule),
    CreditModule,
    forwardRef(() => PackageModule),

  ],
  controllers: [BookingClassController],
  providers: [
    BookingClassService,
    {
      provide: BOOKING_CLASS_REPOSITORY,
      useClass: BookingClassRepositoryImpl,
    },
  ],
  exports: [BOOKING_CLASS_REPOSITORY],
})
export class BookingModule {}
