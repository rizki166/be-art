import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('instructure')
export class Instructure {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, nullable: true })
  name: string;

  @Column({ nullable: true })
  image: string;
}
