import { Injectable } from "@nestjs/common";
import * as nodemailer from 'nodemailer';
// import { env } from "process";
@Injectable()
export class EmailService {

   private readonly transporter = nodemailer.createTransport({
    host: process.env.HOST_EMAIL,
    port: Number(process.env.PORT_SMTP ?? 587),
    secure: Number(process.env.MAIL_PORT) === 465, // 465 = true, 587 = false
    auth: {
      user: process.env.USERNAME_EMAIL,
      pass: process.env.PASSWORD_EMAIL,
    },
  });
  async sendDailyReport(total: number, byMethod: any[]) {

    // const transporter = nodemailer.createTransport({
    //   host: process.env.HOST_EMAIL,
    //   port: Number(process.env.PORT_SMTP) || 465,
    //   secure: true,
    //   auth: {
        
    //     user: process.env.USERNAME_EMAIL,
    //     pass: process.env.PASSWORD_EMAIL,
    //   },
    //   tls: { rejectUnauthorized: false },
    // });

    // await transporter.verify();

    const methodList = byMethod
      .map(
        (m) =>
          `<li><b>${m.payment_method.toUpperCase()}</b>: Rp ${m.total.toLocaleString(
            'id-ID',
          )}</li>`,
      )
      .join('');

    await this.transporter.sendMail({
      from: `"Mira Pilates System" <${process.env.USERNAME_EMAIL}>`,
      to: 'rizkimuhamad953@gmail.com',
      subject: 'Daily Payment Report',
      html: `
        <h2>Laporan Pendapatan Hari Ini</h2>
        <p><b>Total:</b> Rp ${total.toLocaleString('id-ID')}</p>
        <h3>Breakdown Pembayaran:</h3>
        <ul>${methodList}</ul>
      `,
    });
  }
}