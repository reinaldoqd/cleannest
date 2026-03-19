import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('sessions')
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  tokenId: string;

  @Column()
  userId: string;

  @Column()
  lastActivity: Date;

  @Column()
  expiresAt: Date;

  @Column()
  refreshExpiresAt: Date;
}
