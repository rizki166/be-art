import { Inject, Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import * as nodemailer from 'nodemailer';
import {
  PAYMENT_REPOSITORY,
  PaymentRepository,
} from '../domain/repository/payment_repository';

@Injectable()
export class PaymentCronService {
  private readonly logger = new Logger(PaymentCronService.name);

  constructor(
    @Inject(PAYMENT_REPOSITORY)
    private readonly paymentRepository: PaymentRepository,
  ) {}

  private readonly transporter = nodemailer.createTransport({
    host: process.env.HOST_EMAIL,
    port: Number(process.env.PORT_SMTP),
    secure: true,
    auth: {
      user: process.env.USERNAME_EMAIL,
      pass: process.env.PASSWORD_EMAIL,
    },
    tls: { rejectUnauthorized: true },
    logger: true,
    debug: true,
  });

  @Cron('* * * * *')
  async handleDailyReport() {
    try {
      const summary = await this.paymentRepository.getTodaySummary();
      await this.sendEmail(summary.total, summary.byMethod);
    } catch (error) {
      this.logger.error(error);
    }
  }

  private async sendEmail(total: number, byMethod: any[]) {
    console.log('Masuk sendEmail');

    // const transporter = nodemailer.createTransport({
    //   host: process.env.HOST_EMAIL,
    //   port: Number(process.env.PORT_SMTP),
    //   secure: false,
    //   auth: {
    //     user: process.env.USERNAME_EMAIL,
    //     pass: process.env.PASSWORD_EMAIL,
    //   },
    //   tls: { rejectUnauthorized: false },
    // });
    console.log({
      HOST_EMAIL: process.env.HOST_EMAIL,
      PORT_SMTP: process.env.PORT_SMTP,
      SECURE: true,
    });
    // console.log('Verify SMTP...');
    // await this.transporter.verify();
    // console.log('SMTP VERIFIED');

    const methodList =
      byMethod
        ?.map(
          (m) =>
            `<li><b>${m.payment_method?.toUpperCase()}</b>: Rp ${m.total?.toLocaleString(
              'id-ID',
            )}</li>`,
        )
        .join('') || '<li>Tidak ada data</li>';

    console.log('Kirim email sekarang...');

    await this.transporter.sendMail({
      from: `"Mira Pilates System" <${process.env.USERNAME_EMAIL}>`,
      to: 'rizkimuhamad953@gmail.com',
      subject: 'Daily Payment Report',
      html: `
        <h2>Laporan Pendapatan Hari Ini</h2>
        <p><b>Total:</b> Rp ${total?.toLocaleString('id-ID')}</p>
        <h3>Breakdown Pembayaran:</h3>
        <ul>${methodList}</ul>
      `,
    });

    console.log('sendMail SUCCESS');
  }
}
