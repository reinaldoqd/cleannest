import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Page } from './page.entity';

export type SectionType = 'text' | 'image' | 'cta';

@Entity()
export class Section {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  pageId: number;

  @ManyToOne(() => Page, (page) => page.sections, { onDelete: 'CASCADE' })
  page: Page;

  @Column()
  order: number;

  @Column()
  type: SectionType;

  @Column({ nullable: true })
  title: string;

  @Column({ nullable: true, type: 'text' })
  content: string;

  @Column({ nullable: true })
  imageUrl: string;

  @Column({ nullable: true })
  ctaLabel: string;

  @Column({ nullable: true })
  ctaUrl: string;

  @Column({ default: true })
  visible: boolean;
}
