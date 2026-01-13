import { Entity, Column, OneToMany } from 'typeorm';
import { DefaultEntity } from '../../../../../shared/model/default_entity';
import { UserRole } from '../enum/user_role';
import { CreditEntity } from '../../../../credits/domain/model/entities/credits_entity';
import { BookingClassEntity } from '../../../../booking/domain/model/entities/booking_entity';
import { PaymentEntity } from '../../../../payment/domain/model/entities/payment_entity';
import { UserStatus } from './enum';

@Entity('users')
export class UserEntity extends DefaultEntity {
  @Column({ nullable: true })
  name?: string;

  @Column({ nullable: true })
  email?: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: string;

  @Column({ nullable: true })
  image?: string;

  @Column({ nullable: true })
  phone?: string;
  @Column({ nullable: true })
  last_activity?: Date;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  signature?: string;
  
  @Column({ nullable: true })
  date_of_birth?: Date;

  @Column({ nullable: true })
  gender?: string;
  @Column({
    type: 'enum',
    enum: UserStatus,
    default: UserStatus.INACTIVE,
    name: 'is_active',
  })
  isActive: UserStatus;

  @OneToMany(() => CreditEntity, (credit) => credit.user)
  credits: CreditEntity[];

  @OneToMany(() => BookingClassEntity, (booking) => booking.user)
  bookings: BookingClassEntity[];

  @OneToMany(() => PaymentEntity, (payment) => payment.user)
  payments: PaymentEntity[];

  @Column({ nullable: true })
  reset_password_token?: string;

  @Column({ nullable: true, type: 'timestamp' })
  reset_password_expired_at?: Date;

  constructor(partial?: Partial<UserEntity>) {
    super();
    Object.assign(this, partial);
  }
}
