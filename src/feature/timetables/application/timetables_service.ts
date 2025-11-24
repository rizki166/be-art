import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTimetablesRequest } from '../domain/model/request/timetables_request';
import { TimetablesResponse } from '../domain/model/response/timetables_response';
import {
  TimetablesRepository,
  TIMETABLES_REPOSITORY,
} from '../domain/repository/timetables_repository';
// import {
//   TimetablesRepository
//   ,
// } from '../domain/repository/timetables_repository';
import { ClassEntity } from '../domain/model/entities/timetables_entity';
import { LessThan } from 'typeorm';

@Injectable()
export class TimetablesService {
  constructor(
    @Inject(TIMETABLES_REPOSITORY)
    private readonly timetablesRepository: TimetablesRepository,

    // @Inject(TIMETABLES_REPOSITORY)
    // private readonly packageRepository: TimetablesRepository,
  ) {}

  async findAll() {
    const now = new Date();

    await this.timetablesRepository.markCompletedBefore(now);

    const data = await this.timetablesRepository.findAll();

    return {
      status: true,
      message: 'Success get timetables',
      data,
    };
  }

  async findById(id: number): Promise<ClassEntity | null> {
    return this.timetablesRepository.findById(id);
  }
  async create(data: Partial<ClassEntity>): Promise<ClassEntity> {
    const entity = this.timetablesRepository.create(data);
    return await this.timetablesRepository.save(entity);
  }

  async removeById(id: number): Promise<void> {
    await this.timetablesRepository.removeById(id);
  }
  async update(data: ClassEntity, id: number): Promise<ClassEntity | null> {
    return this.timetablesRepository.update(data, id);
  }
}
