import { DataSourceOptions } from 'typeorm';
import { UserEntity } from '../../feature/auth/domain/model/entities/user_entity';
import path from 'path';
import { Instructure } from '../../feature/instructure/domain/entities/instructure.entity';
import 'dotenv/config';
import { PackageEntity } from '../../feature/package/domain/model/entities/package_entity';
import { PaymentEntity } from '../../feature/payment/domain/model/entities/payment_entity';
import { ClassEntity } from '../../feature/timetables/domain/model/entities/timetables_entity';
import { CreditEntity } from '../../feature/credits/domain/model/entities/credits_entity';
import { BookingClassEntity } from '../../feature/booking/domain/model/entities/booking_entity';
import { UserVerificationEntity } from '../../feature/auth/domain/model/entities/user_verification_entity';
import { CreditActivityEntity } from '../../feature/credits/domain/model/entities/credits_activity';
import { InvoiceEntity } from '../../feature/invoice/domain/model/entities/invoice_entity';
import { BookingRescheduleHistoryEntity } from '../../feature/booking/domain/model/entities/reschedule_history';
import { ClassEntityPackage } from '../../feature/class/domain/entities/class.entity';

export function dbConfiguration(): DataSourceOptions {
  const isProd = process.env.NODE_ENV === 'production';

  return {
    type: 'mysql',
    host: process.env.DATABASE_HOST || 'localhost',
    port: Number(process.env.DATABASE_PORT) || 3306,
    username: process.env.DATABASE_USER || 'root',
    password: process.env.DATABASE_PASSWORD || '',
    database: process.env.DATABASE_NAME || 'test',
    entities: [
      UserEntity,
      Instructure,
      PackageEntity,
      PaymentEntity,
      ClassEntity,
      CreditEntity,
      BookingClassEntity,
      UserVerificationEntity,
      CreditActivityEntity,
      BookingRescheduleHistoryEntity,
      InvoiceEntity,
      ClassEntityPackage,
    ],
    migrations: [
      isProd
        ? path.join(__dirname, '../dist/migrations/*.{js}')
        : path.join(__dirname, '../../core/migrations/*.{ts,js}'),
    ],
    synchronize: false,
  };
}
