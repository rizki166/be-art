import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { Inject } from '@nestjs/common';
import {
  TIMETABLES_REPOSITORY,
  TimetablesRepository,
} from '../domain/repository/timetables_repository';

@Injectable()
export class TimetablesCron {
  constructor(
    @Inject(TIMETABLES_REPOSITORY)
    private readonly timetablesRepository: TimetablesRepository,
  ) {}

  @Cron('*/5 * * * *')
  async handleMarkCompleted() {
    await this.timetablesRepository.markCompletedBefore();
  }
}
