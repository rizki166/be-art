import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { PackageEntity } from '../../domain/model/entities/package_entity';
import { PaymentEntity } from '../../../payment/domain/model/entities/payment_entity';
import { CreditEntity } from '../../../credits/domain/model/entities/credits_entity';

import { PackageService } from '../../application/package_service';
import { PackageController } from '../controllers/package_controllers';
import { PackageRepositoryImpl } from '../../infrastructure/persitance/package_repository_impl';
import { PACKAGE_REPOSITORY } from '../../domain/repository/package_repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([PackageEntity, PaymentEntity, CreditEntity]),
  ],
  controllers: [PackageController],
  providers: [
    PackageService,
    {
      provide: PACKAGE_REPOSITORY,
      useClass: PackageRepositoryImpl,
    },
  ],
  exports: [PACKAGE_REPOSITORY],
})
export class PackageModule {}
