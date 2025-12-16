import { Injectable } from '@nestjs/common';
import { InstructureRepository } from '../domain/repository/instructure_repository';

@Injectable()
export class InstructureService {
  constructor(private readonly repo: InstructureRepository) {}

  getAll() {
    return this.repo.findAll();
  }

  create(data: { name?: string; image?: string }) {
    return this.repo.create(data);
  }
  getId(id: number) {
    return this.repo.findById(id);
  }
  update(id: number, data: { name: string; image?: string }) {
    return this.repo.update(id, data);
  }
  delete(id: number) {
    return this.repo.delete(id);
  }
}
