import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
// import { CreditActivityEntity } from '../../domain/model/entities/credit_activity_entity';
import { CreditActivityRepository } from '../../domain/repository/credit_activity_repository';
import { CreditActivityEntity } from '../../domain/model/entities/credits_activity';
import { CreditActivityResponse } from '../../domain/model/response/credit_activity_response';

@Injectable()
export class CreditActivityRepositoryImpl implements CreditActivityRepository {
  constructor(
    @InjectRepository(CreditActivityEntity)
    private readonly creditActivityRepository: Repository<CreditActivityEntity>,
  ) {}

  create(data: Partial<CreditActivityEntity>): CreditActivityEntity {
    return this.creditActivityRepository.create(data);
  }

  async save(entity: CreditActivityEntity): Promise<CreditActivityEntity> {
    return this.creditActivityRepository.save(entity);
  }

  // async findByCreditId(creditId: number): Promise<CreditActivityResponse[]> {
  //   const data = await this.creditActivityRepository.find({
  //     where: { credit: { id: creditId } },
  //     relations: ['user'],
  //     order: { created_at: 'DESC' },
  //   });

  //   return data.map((item) => new CreditActivityResponse(item));
  // }

  async getall(): Promise<CreditActivityResponse[]> {
    const data = await this.creditActivityRepository.find({
      relations: {
        user: true,
        package: true,
        payment: true,
        booking: {
          class: true,
        },
        credit: true,
      },
      order: { created_at: 'DESC' },
    });

    return data.map((item) => new CreditActivityResponse(item));
  }
  async getallByUserId(userId: number): Promise<CreditActivityResponse[]> {
    const data = await this.creditActivityRepository.find({
      where: { user: { id: userId } },
      relations: {
        user: true,
        package: true,
        payment: true,
        booking: {
          class: true,
        },
        credit: true,
      },
      order: { created_at: 'DESC' },
    });

    return data.map((item) => new CreditActivityResponse(item));
  }
}
