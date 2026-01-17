import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClassEntityPackage } from '../entities/class.entity';
// import { ClassEntity } from 'src/feature/timetables/domain/model/entities/timetables_entity';
// import { Instructure } from '../entities/class.entity';

@Injectable()
export class ClassRepository {
  constructor(
    @InjectRepository(ClassEntityPackage)
    private readonly repo: Repository<ClassEntityPackage>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(data: Partial<ClassEntityPackage>) {
    const inst = this.repo.create(data);
    return this.repo.save(inst);
  }

  findById(id: number) {
    return this.repo.findOneBy({ id });
  }

  update(id: number, data: Partial<ClassEntityPackage>) {
    return this.repo.update(id, data);
  }

  delete(id: number) {
    return this.repo.delete(id);
  }
}
