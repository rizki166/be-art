import { NestFactory } from '@nestjs/core';
import { AppModule } from './shared/module/app_module';
import { FailedResponseInterceptor } from './shared/interceptor/failed_response_interceptor';
import { SuccessResponseInterceptor } from './shared/interceptor/success_response_interceptor';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: true, // atau array domain kalau mau restrict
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
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
