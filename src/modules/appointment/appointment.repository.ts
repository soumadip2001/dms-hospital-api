import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment } from './entities/appointment.entity';
import { Repository } from 'typeorm';
import { AppointmentTypeEnum } from '../../config/config.enum';

@Injectable()
export class AppointmentRepository {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepo: Repository<Appointment>,
  ) {}
  async createAppointment(
    patientid: string,
    orgid: string,
    scheduleAt: string,
    type: AppointmentTypeEnum
  ) {
    try {
      const appmtInfo = await this.appointmentRepo.save({
        org_id: orgid,
        patient_id: patientid,
        scheduled_at: scheduleAt,
        type: type
      });
      return appmtInfo;
    } catch (err) {
      console.log('Error from  createAppointment--', err);
      throw err;
    }
  }
  // need to add date greater than today
  async getAppointmentByUserid(patientid: string) {
    try {
      const getAppointmentInfoBypatientid = await this.appointmentRepo.find({
        where: { patient_id: patientid },
      });
      return getAppointmentInfoBypatientid;
    } catch (err: any) {
      console.log('Error from getAppointmentByUserid ---', err);
      throw err;
    }
  }
}
