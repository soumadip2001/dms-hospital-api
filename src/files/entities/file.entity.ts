import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('files')
export class File {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  original_name: string;

  @Column()
  filename: string;

  @Column()
  mime_type: string;

  @Column()
  size: number;

  @Column()
  path: string;

  @Column('timestamp')
  created_at: Date;

  @Column('uuid')
  user_id: string;
}
