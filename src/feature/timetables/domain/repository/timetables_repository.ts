import { ClassEntity } from '../model/entities/timetables_entity';

export const TIMETABLES_REPOSITORY = 'TIMETABLES_REPOSITORY';

export interface TimetablesRepository {
  findAll(): Promise<ClassEntity[]>;
  findById(id: number): Promise<ClassEntity | null>;
  create(data: Partial<ClassEntity>): ClassEntity;
  save(entity: ClassEntity): Promise<ClassEntity>;
  removeById(id: number): Promise<void>;
  update(data: Partial<ClassEntity>, id: number): Promise<ClassEntity | null>;
  markCompletedBefore(): Promise<void>;
  findOne(data: Partial<ClassEntity>): Promise<ClassEntity | null>;
  findUpcomingClassUser(userId: number): Promise<ClassEntity[]>;
  findHistoryClassUser(userId: number): Promise<ClassEntity[]>;
  findAllUpcomingClasses(): Promise<ClassEntity[]>;
}
