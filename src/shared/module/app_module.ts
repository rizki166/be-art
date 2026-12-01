import {
  Module,
  NestModule,
  MiddlewareConsumer,
  RequestMethod,
} from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { InstructureModule } from "../../feature/instructure/presentation/module/instructure_module";

import { APP_INTERCEPTOR } from "@nestjs/core";
import { TransactionInterceptor } from "../interceptor/transaction_interceptor";
import { dbConfiguration } from "../connection/db_configuration";

@Module({
  imports: [
    TypeOrmModule.forRoot(dbConfiguration()), 
    InstructureModule,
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
    // ...
  }
}