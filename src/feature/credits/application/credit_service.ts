import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
// import { CreateTimetablesRequest } from '../domain/model/request/credits_request';
// import { TimetablesResponse } from '../domain/model/response/credits_response';
// import {
//   TimetablesRepository,
//   TIMETABLES_REPOSITORY,
// } from '../domain/repository/credits_repository';
// import {
//   TimetablesRepository
//   ,
// } from '../domain/repository/timetables_repository';
// import { ClassEntity } from '../domain/model/entities/credits_entity';
import { LessThan } from 'typeorm';
import {
  CREDITS_REPOSITORY,
  CreditsRepository,
} from '../domain/repository/credits_repository';
import { find } from 'rxjs';
import { CreditsResponse } from '../domain/model/response/credits_response';

@Injectable()
export class CreditService {
  constructor(
    @Inject(CREDITS_REPOSITORY)
    private readonly CreditsRepository: CreditsRepository,
  ) {}

  async findAll() {
    const data = await this.CreditsRepository.findAll();

    return {
      status: true,
      message: 'Success get timetables',
      data,
    };
  }

  async findById(id: number): Promise<CreditsResponse | null> {
    return this.CreditsRepository.findById(id);
  }

  async findAllByUser(userId: number) {
    if (!userId || isNaN(Number(userId))) {
      throw new BadRequestException('User ID not valid');
    }

    return {
      status: true,
      message: 'Success get user historical credits',
      data: await this.CreditsRepository.findAllByUser(userId),
    };
  }

  // async create(data: Partial<ClassEntity>): Promise<ClassEntity> {
  //   const entity = this.timetablesRepository.create(data);
  //   return await this.timetablesRepository.save(entity);
  // }

  // async removeById(id: number): Promise<void> {
  //   await this.timetablesRepository.removeById(id);
  // }
  // async update(data: ClassEntity, id: number): Promise<ClassEntity | null> {
  //   return this.timetablesRepository.update(data, id);
  // }
}
