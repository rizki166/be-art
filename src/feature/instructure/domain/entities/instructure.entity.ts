import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("news")
export class News {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ unique: true })
  slug!: string;

  @Column()
  title!: string;

  @Column()
  category!: string;

  @Column("text")
  description!: string;

  @Column("longtext")
  content!: string;

  @Column()
  image!: string;

  @Column()
  author!: string;

  @Column()
  seoTitle!: string;

  @Column("text")
  seoDescription!: string;

  @Column("simple-array")
  keywords!: string[];

  @Column()
  readTime!: string;

  @Column({ default: true })
  isPublished!: boolean;

  @Column({
    type: "timestamp",
    nullable: true,
  })
  publishedAt!: Date | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}