import { NestFactory } from '@nestjs/core';
import { AppModule } from './shared/module/app_module';
import { FailedResponseInterceptor } from './shared/interceptor/failed_response_interceptor';
import { SuccessResponseInterceptor } from './shared/interceptor/success_response_interceptor';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { NestExpressApplication } from '@nestjs/platform-express';
import { Logger } from '@nestjs/common';

import * as fs from 'fs';
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const uploadPath = join(__dirname, '..', 'uploads');
  if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
  }

  app.useStaticAssets(uploadPath, {
    prefix: '/uploads/',
  });
  Logger.log('This is a log message'); // akan tampil di konsol
  Logger.warn('This is a warning'); // akan tampil di konsol
  Logger.error('This is an error');

  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'Accept',
      'Origin',
    ],
    credentials: true,
  });

  app.useGlobalInterceptors(new SuccessResponseInterceptor());
  app.useGlobalFilters(new FailedResponseInterceptor());
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );
  console.log('PAYMENT_REPO_ID:', process.env.PAYMENT_REPO_ID);
  console.log('PAYMENT_TOKEN:', process.env.PAYMENT_TOKEN);
  console.log('APP_URL:', process.env.APP_URL);

  console.log('Database name:', process.env.DATABASE_NAME);
  const port = process.env.PORT || 3000;
  await app.listen(port);

  // console.log(app.listen(3000));
  // console.log('🚀 Server started on port 3000');
}
bootstrap();
