import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreditEntity } from '../../domain/model/entities/credits_entity';
import { CREDITS_REPOSITORY } from '../../domain/repository/credits_repository';
import { CreditsRepositoryImpl } from '../../infrastructure/persitance/credits_repository_impl';
import { CreditController } from '../controllers/credits_controllers';
import { CreditService } from '../../application/credit_service';

@Module({
  imports: [TypeOrmModule.forFeature([CreditEntity])],
  controllers: [CreditController],
  providers: [
    CreditService,
    {
      provide: CREDITS_REPOSITORY,
      useClass: CreditsRepositoryImpl,
    },
  ],
  exports: [CREDITS_REPOSITORY],
})
export class CreditModule {}
