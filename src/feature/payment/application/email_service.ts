import { Injectable } from "@nestjs/common";
import * as nodemailer from 'nodemailer';
// import { env } from "process";
@Injectable()
export class EmailService {

  //  private readonly transporter = nodemailer.createTransport({
  //   host: process.env.HOST_EMAIL,
  //   port: Number(process.env.PORT_SMTP ?? 587),
  //   secure: Number(process.env.MAIL_PORT) === 465, // 465 = true, 587 = false
  //   auth: {
  //     user: process.env.USERNAME_EMAIL,
  //     pass: process.env.PASSWORD_EMAIL,
  //   },
  // });

}