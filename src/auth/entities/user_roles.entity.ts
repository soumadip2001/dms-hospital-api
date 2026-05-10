import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('user_roles')
export class UserRoles {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'uuid',
  })
  user_id: string;

  @Column({
    type: 'varchar',
    length: 50,
  })
  role: string;

  @Column({
    type: 'uuid',
  })
  org_id: string | null = null;

  @Column({
    type: 'boolean',
    default: false,
  })
  is_verified: boolean = true;

  @CreateDateColumn({
    type: 'timestamptz',
  })
  granted_at: Date;

  @Column({
    type: 'timestamptz',
    nullable: true,
  })
  revoked_at: Date | null;
}
