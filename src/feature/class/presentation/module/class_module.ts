import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClassRepository } from '../../domain/repository/class_repository';
import { ClassService } from '../../application/class_service';
import { ClassController } from '../controller/class_controller';
import { ClassEntityPackage } from '../../domain/entities/class.entity';
// import { ClassEntity } from 'src/feature/timetables/domain/model/entities/timetables_entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClassEntityPackage])],
  controllers: [ClassController],
  providers: [ClassRepository, ClassService],
})
export class ClassModule {}
