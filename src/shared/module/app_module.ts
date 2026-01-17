import {
  Module,
  NestModule,
  MiddlewareConsumer,
  RequestMethod,
} from '@nestjs/common';
import { UserModule } from '../../feature/auth/presentation/module/user_module';
import { DatabaseModule } from './database_module';
import { AuthModule } from '../../feature/auth/presentation/module/auth_module';
import { AuthMiddleware } from '../../feature/auth/presentation/middleware/auth_middleware';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { TransactionInterceptor } from '../interceptor/transaction_interceptor';
import { ScheduleModule } from '@nestjs/schedule';
import { InstructureModule } from '../../feature/instructure/presentation/module/instructure_module';
import { PackageModule } from 'src/feature/package/presentation/module/package_module';
import { PaymentModule } from 'src/feature/payment/presentation/module/payment_module';
import { TimetablesModule } from 'src/feature/timetables/presentation/module/timetables_module';
import { CreditModule } from 'src/feature/credits/presentation/module/credits_module';
import { BookingModule } from 'src/feature/booking/presentation/module/booking_module';
import { InvoiceModule } from 'src/feature/invoice/presentation/module/invoice_module';
// import { UploadModule } from './multer_module';
import { ConfigModule } from '@nestjs/config';
import { ClassModule } from 'src/feature/class/presentation/module/class_module';

@Module({
  imports: [
    DatabaseModule,
    UserModule,
    AuthModule,
    InstructureModule,
    PackageModule,
    PaymentModule,
    TimetablesModule,
    CreditModule,
    BookingModule,
    InvoiceModule,
    ClassModule,
    // UploadModule
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: TransactionInterceptor,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .exclude(
        { path: 'cats', method: RequestMethod.GET },
        { path: 'cats', method: RequestMethod.POST },
        { path: 'cats/:id', method: RequestMethod.ALL },
      )
      .forRoutes(
        { path: 'user', method: RequestMethod.ALL },
        { path: 'user/:id', method: RequestMethod.ALL },
      );
  }
}
