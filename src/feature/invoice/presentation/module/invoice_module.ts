import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookingModule } from '../../../booking/presentation/module/booking_module';
import { CreditModule } from 'src/feature/credits/presentation/module/credits_module';
import { InvoiceEntity } from '../../domain/model/entities/invoice_entity';
import { InvoiceController } from '../controllers/invoice_controllers';
import { InvoiceService } from '../../application/invoice_service';
import { INVOICE_REPOSITORY } from '../../domain/repository/invoice_repository';
import { InvoiceRepositoryImpl } from '../../infrastructure/persitance/invoice_repository_impl';

@Module({
  imports: [
    TypeOrmModule.forFeature([InvoiceEntity]),
    InvoiceModule,
    forwardRef(() => BookingModule),
    forwardRef(() => CreditModule),
  ],
  controllers: [InvoiceController],
  providers: [
    InvoiceService,
    {
      provide: INVOICE_REPOSITORY,
      useClass: InvoiceRepositoryImpl,
    },
  ],
  exports: [INVOICE_REPOSITORY],
})
export class InvoiceModule {}
