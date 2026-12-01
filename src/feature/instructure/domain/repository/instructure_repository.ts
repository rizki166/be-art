import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { News } from '../entities/instructure.entity';

@Injectable()
export class NewsRepository {
  constructor(
    @InjectRepository(News)
    private readonly repo: Repository<News>,
  ) {}

  findAll() {
    return this.repo.find();
  }

  create(data: Partial<News>) {
    const inst = this.repo.create(data);
    return this.repo.save(inst);
  }
  findById(id: string) {
    return this.repo.findOneBy({ id: id });
  }
  update(id: number, data: Partial<News>) {
    return this.repo.update(id, data);
  }
  delete(id: number) {
    return this.repo.delete(id);
  }
}
