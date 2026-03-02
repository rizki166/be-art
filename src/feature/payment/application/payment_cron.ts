import { Inject, Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import {
  PAYMENT_REPOSITORY,
  PaymentRepository,
} from '../domain/repository/payment_repository';
import { EmailService } from './email_service';

@Injectable()
export class PaymentCronService {
  private readonly logger = new Logger(PaymentCronService.name);

  constructor(
    @Inject(PAYMENT_REPOSITORY)
    private readonly paymentRepository: PaymentRepository,
    private readonly emailService: EmailService,
  ) {}

  @Cron('* * * * *')
  async sendDailyReport() {
    try {
      this.logger.log('Running daily payment report cron...');

      const summary = await this.paymentRepository.getTodaySummary();

      await this.emailService.sendDailyReport(
        summary.total,
        summary.byMethod,
      );

      this.logger.log('Daily payment report sent successfully.');
    } catch (error) {
      this.logger.error('Failed to send daily payment report', error);
    }
  }
}