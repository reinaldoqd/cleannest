import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Page } from './page.entity';

@Entity()
export class Section {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Page, { onDelete: 'CASCADE' })
  page: Page;

  @Column()
  pageId: number;

  @Column()
  order: number;

  @Column()
  type: 'text' | 'image' | 'cta';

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
