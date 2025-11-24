import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Instructure } from '../entities/instructure.entity';

@Injectable()
export class InstructureRepository {
  constructor(
    @InjectRepository(Instructure)
    private readonly repo: Repository<Instructure>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(data: Partial<Instructure>) {
    const inst = this.repo.create(data);
    return this.repo.save(inst);
  }
  findById(id: number) {
    return this.repo.findOneBy({ id: id });
  }
  update(id: number, data: Partial<Instructure>) {
    return this.repo.update(id, data);
  }
  delete(id: number) {
    return this.repo.delete(id);
  }
}
