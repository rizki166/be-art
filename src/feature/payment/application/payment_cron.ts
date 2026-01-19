import { Inject, Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import {
  PAYMENT_REPOSITORY,
  PaymentRepository,
} from '../domain/repository/payment_repository';

// @Injectable()
// export class PaymentCronService {
//   private readonly logger = new Logger(PaymentCronService.name);

//   constructor(
//     @Inject(PAYMENT_REPOSITORY)
//     private readonly paymentRepository: PaymentRepository,
//   ) {}
//   @Cron('*/5 * * * * *')
//   // async handleExpirePendingPayments() {
//   //   try {
//   //     // await this.paymentRepository.markCompletedBefore();
//   //     this.logger.log('Checked and expired pending payments.');
//   //   } catch (err) {
//   //     this.logger.error('Failed to expire pending payments', err);
//   //   }
//   // }
// }
