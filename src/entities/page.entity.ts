import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Section } from './section.entity';

@Entity()
export class Page {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  slug: string;

  @Column()
  title: string;

  @Column({ nullable: true })
  metaDescription: string;

  @Column({ nullable: true })
  heroTitle: string;

  @Column({ nullable: true })
  heroSubtitle: string;

  @Column({ nullable: true })
  heroCtaText: string;

  @Column({ nullable: true })
  heroCtaUrl: string;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Section, (section) => section.page, { cascade: true })
  sections: Section[];
}
