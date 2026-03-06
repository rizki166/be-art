import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentEntity } from '../../domain/model/entities/payment_entity';
import { PaymentController } from '../controllers/payment_controllers';
import { PaymentService } from '../../application/payment_service';
import { PAYMENT_REPOSITORY } from '../../domain/repository/payment_repository';
import { PaymentRepositoryImpl } from '../../infrastructure/persitance/payment_repository_impl';
import { PackageModule } from 'src/feature/package/presentation/module/package_module';
import { CreditModule } from 'src/feature/credits/presentation/module/credits_module';
import { UserModule } from 'src/feature/auth/presentation/module/user_module';
import { PaymentCronService } from '../../application/payment_cron';
import { EmailService } from '../../application/email_service';
// import { PaymentCronService } from '../../application/payment_cron';

@Module({
  imports: [
    TypeOrmModule.forFeature([PaymentEntity]),
    PackageModule,
    CreditModule,
    forwardRef(() => UserModule),
  ],

  controllers: [PaymentController],
  providers: [
    PaymentService,
    PaymentCronService,
    EmailService,
    {
      provide: PAYMENT_REPOSITORY,
      useClass: PaymentRepositoryImpl,
    },
  ],
  exports: [PAYMENT_REPOSITORY],
})
export class PaymentModule {}
