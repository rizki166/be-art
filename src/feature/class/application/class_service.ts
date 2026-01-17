import { BadRequestException, Injectable } from '@nestjs/common';
import { ClassRepository } from '../domain/repository/class_repository';

@Injectable()
export class ClassService {
  constructor(private readonly repo: ClassRepository) {}

  getAll() {
    return this.repo.findAll();
  }

  create(data: {
    nameClass: string;
    typeClass: string;
    instructorLevel: string;
  }) {
    return this.repo.create(data);
  }
  getId(id: number) {
    return this.repo.findById(id);
  }
  update(id: number, data: { nameClass: string; typeClass: string }) {
    return this.repo.update(id, data);
  }
  async delete(id: number) {
    try {
      await this.repo.delete(id);
    } catch (err) {
      throw new BadRequestException(
        'This class is currently used in a package and cannot be deleted',
      );
    }
  }
}
