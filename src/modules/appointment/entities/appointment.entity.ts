import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../auth/entities/user.entity';
import { Organization } from '../../organization/entities/organization.entity';
import { AppointmentStatusEnum, AppointmentTypeEnum, PaymentStatusEnum } from '../../../config/config.enum';



@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  // ---------------- PATIENT ----------------
  @Index('idx_appt_patient')
  @Column({ type: 'uuid' })
  patient_id!: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'patient_id' })
  patient!: User;

  // ---------------- DOCTOR ----------------
  @Index('idx_appt_doctor')
  @Column({ type: 'uuid', nullable: true })
  doctor_id: string | null = null;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'doctor_id' })
  doctor: User | null = null;

  // ---------------- ORGANIZATION ----------------
  @Index('idx_appt_org')
  @Column({ type: 'uuid', nullable: true })
  org_id!: string | null;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: 'org_id' })
  organization!: Organization | null;

  // ---------------- TYPE ----------------
  @Column({
    type: 'enum',
    enum: AppointmentTypeEnum,
    default: AppointmentTypeEnum.FOLLOUP,
  })
  type!: AppointmentTypeEnum;

  // ---------------- STATUS ----------------
  @Column({
    type: 'enum',
    enum: AppointmentStatusEnum,
    default: AppointmentStatusEnum.PENDING,
  })
  status!: AppointmentStatusEnum;

  // ---------------- SCHEDULE ----------------
  @Index('idx_appt_scheduled')
  @Column({
    type: 'timestamptz',
  })
  scheduled_at!: Date;

  // ---------------- NOTES ----------------
  @Column({
    type: 'text',
    nullable: true,
  })
  notes!: string | null;

  // ---------------- CANCELLATION ----------------
  @Column({
    type: 'text',
    nullable: true,
  })
  cancellation_reason!: string | null;

  // ---------------- FEES ----------------
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    nullable: true,
  })
  fee_charged!: number | null;

  // ---------------- PAYMENT ----------------
  @Column({
    type: 'enum',
    enum: PaymentStatusEnum,
    default: PaymentStatusEnum.PENDING,
  })
  payment_status!: PaymentStatusEnum;

  // ---------------- REMINDER ----------------
  @Column({
    type: 'timestamptz',
    nullable: true,
  })
  reminder_sent_at!: Date | null;

  // ---------------- TIMESTAMPS ----------------
  @CreateDateColumn({
    type: 'timestamptz',
  })
  created_at!: Date;

  @UpdateDateColumn({
    type: 'timestamptz',
  })
  updated_at!: Date;
}