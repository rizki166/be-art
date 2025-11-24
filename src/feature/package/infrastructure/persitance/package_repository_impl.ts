import { InjectRepository } from '@nestjs/typeorm';
import { PackageEntity } from '../../domain/model/entities/package_entity';
import { PackageRepository } from '../../domain/repository/package_repository';
import { Injectable } from '@nestjs/common';
import { getEntityManager } from 'src/shared/provider/transaction_provider';
import { Repository } from 'typeorm';

@Injectable()
export class PackageRepositoryImpl implements PackageRepository {
  constructor(
    @InjectRepository(PackageEntity)
    private readonly baseRepo: Repository<PackageEntity>,
  ) {}

  private get repo(): Repository<PackageEntity> {
    const manager = getEntityManager(this.baseRepo.manager);
    return manager.getRepository(PackageEntity);
  }

  async findAll(): Promise<PackageEntity[]> {
    return this.repo.find();
  }

  async findById(id: number): Promise<PackageEntity | null> {
    return this.repo.findOneBy({ id });
  }

  async findByName(name: string): Promise<PackageEntity | null> {
    return this.repo.findOneBy({ name });
  }

  async create(data: PackageEntity): Promise<PackageEntity | null> {
    return this.repo.save(data);
  }

  async update(data: PackageEntity, id: number): Promise<PackageEntity | null> {
    return this.repo.save({ ...data, id });
  }

  async removeById(id: number): Promise<void> {
    await this.repo.delete(id);
  }
  async save(entity: PackageEntity): Promise<PackageEntity> {
    return this.repo.save(entity);
  }
}
