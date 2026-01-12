import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Instructure } from '../../domain/entities/instructure.entity';
import { InstructureRepository } from '../../domain/repository/instructure_repository';
import { InstructureService } from '../../application/instructure_service';
import { InstructureController } from '../controller/instructure_controller';

@Module({
  imports: [TypeOrmModule.forFeature([Instructure])],
  controllers: [InstructureController],
  providers: [InstructureRepository, InstructureService],
})
export class InstructureModule {}
