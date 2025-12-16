import {
  Entity,
  Column,
  ManyToOne,
  CreateDateColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { UserEntity } from './user_entity';

@Entity('user_verification')
export class UserVerificationEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => UserEntity)
  user: UserEntity;

  @Column()
  code: string;

  @Column({ default: false })
  isUsed: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @Column()
  expiresAt: Date;

  @Column({ default: 0 })
  requestCount: number;

  constructor(partial?: Partial<UserVerificationEntity>) {
    Object.assign(this, partial);
  }
}
