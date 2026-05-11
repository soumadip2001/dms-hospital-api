import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
} from 'typeorm';
import { OrgTypeEnum } from '../../../config/config.enum';

@Entity('organizations')
export class Organization {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'varchar',
    length: 200,
  })
  name: string;

  @Column({
    type: 'enum',
    enum: OrgTypeEnum,
    enumName: 'org_type_enum',
  })
  type: OrgTypeEnum;

  @Column({
    type: 'varchar',
    length: 100,
    unique: true,
    nullable: true,
  })
  registration_no: string;

  @Column({
    type: 'jsonb',
    nullable: true,
  })
  address: Record<string, any>;

  @Column({
    type: 'jsonb',
    nullable: true,
  })
  contact: Record<string, any>;

  @Column({
    type: 'text',
    array: true,
    nullable: true,
  })
  services: string[];

  @Column({
    type: 'jsonb',
    nullable: true,
  })
  operating_hours: Record<string, any>;

  @Column({
    type: 'jsonb',
    default: () => "'{}'::jsonb",
  })
  settings: Record<string, any>;

  @Column({
    type: 'boolean',
    default: true,
  })
  is_active: boolean;

  @CreateDateColumn({
    type: 'timestamptz',
  })
  created_at: Date;

  @DeleteDateColumn({
    type: 'timestamptz',
    nullable: true,
  })
  deleted_at: Date | null;
}