import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { News } from '../../domain/entities/instructure.entity';
import { NewsController } from '../controller/instructure_controller';
import { NewsService } from '../../application/instructure_service';
import { NewsRepository } from '../../domain/repository/instructure_repository';

@Module({
  imports: [TypeOrmModule.forFeature([News])],
  controllers: [NewsController],
  providers: [NewsService, NewsRepository],
})
export class InstructureModule {}
