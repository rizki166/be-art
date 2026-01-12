import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreditEntity } from '../../domain/model/entities/credits_entity';
import { CREDITS_REPOSITORY } from '../../domain/repository/credits_repository';
import { CreditsRepositoryImpl } from '../../infrastructure/persitance/credits_repository_impl';
import { CreditController } from '../controllers/credits_controllers';
import { CreditService } from '../../application/credit_service';
import { CreditActivityEntity } from '../../domain/model/entities/credits_activity';
import { CREDIT_ACTIVITY_REPOSITORY } from '../../domain/repository/credit_activity_repository';
import { CreditActivityRepositoryImpl } from '../../infrastructure/persitance/credit_activity_repository_impl';

@Module({
  imports: [TypeOrmModule.forFeature([CreditEntity, CreditActivityEntity])],
  controllers: [CreditController],
  providers: [
    CreditService,
    {
      provide: CREDITS_REPOSITORY,
      useClass: CreditsRepositoryImpl,
    },
    {
      provide: CREDIT_ACTIVITY_REPOSITORY,
      useClass: CreditActivityRepositoryImpl,
    },
  ],
  exports: [CREDITS_REPOSITORY, CreditService, CREDIT_ACTIVITY_REPOSITORY],
})
export class CreditModule {}
