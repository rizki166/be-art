import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassEntity } from '../../domain/model/entities/timetables_entity';
import { TimeTablesController } from '../controllers/timetables_controllers';
import { TimetablesService } from '../../application/timetables_service';
import { TIMETABLES_REPOSITORY } from '../../domain/repository/timetables_repository';
import { TimetablesRepositoryImpl } from '../../infrastructure/persitance/timetables_repository_impl';
import { BookingModule } from '../../../booking/presentation/module/booking_module';
import { CreditModule } from 'src/feature/credits/presentation/module/credits_module';
import { TimetablesCron } from '../../application/timetables.cron';

@Module({
  imports: [
    TypeOrmModule.forFeature([ClassEntity]),
    TimetablesModule,
    forwardRef(() => BookingModule),
    forwardRef(() => CreditModule),
  ],
  controllers: [TimeTablesController],
  providers: [
    TimetablesService,
    TimetablesCron,
    {
      provide: TIMETABLES_REPOSITORY,
      useClass: TimetablesRepositoryImpl,
    },
  ],
  exports: [TIMETABLES_REPOSITORY],
})
export class TimetablesModule {}
