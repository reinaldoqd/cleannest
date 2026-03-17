import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class SiteConfig {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  key: string;

  @Column({ type: 'text' })
  value: string;
}
