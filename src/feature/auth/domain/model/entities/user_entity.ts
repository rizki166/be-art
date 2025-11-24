import { Entity, Column, OneToMany } from 'typeorm';
import { DefaultEntity } from '../../../../../shared/model/default_entity';
import { UserRole } from '../enum/user_role';
import { CreditEntity } from '../../../../credits/domain/model/entities/credits_entity';
import { BookingClassEntity } from '../../../../booking/domain//model/entities/booking_entity';

@Entity('users')
export class UserEntity extends DefaultEntity {
  @Column({ nullable: true })
  name?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  username?: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: string;

  @Column({ default: true, name: 'is_active' })
  isActive: boolean;


  @OneToMany(() => CreditEntity, (credit) => credit.user)
  credits: CreditEntity[];

  @OneToMany(() => BookingClassEntity, (booking) => booking.user)
  bookings: BookingClassEntity[];
}
