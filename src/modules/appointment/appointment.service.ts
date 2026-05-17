import {
  HttpCode,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { OrganizationRepository } from '../organization/organization.repository';
import { AppointmentRepository } from './appointment.repository';
import { AppointmentTypeEnum } from '../../config/config.enum';

@Injectable()
export class AppointmentService {
  constructor(
    private readonly orgRepository: OrganizationRepository,
    private readonly appointmentRepository: AppointmentRepository,
  ) {}
  async create(body: CreateAppointmentDto, user: any) {
    try {
      const getOrganizationById = await this.orgRepository.getOrganizationInfo(
        body.orgid,
      );
      if (!getOrganizationById)
        throw new HttpException(
          'No organization found---',
          HttpStatus.NOT_FOUND,
        );
      const bookAppointment =
        await this.appointmentRepository.createAppointment(
          user.id,
          getOrganizationById.id,
          body.scheduled_at,
          AppointmentTypeEnum.DIAGNOSTIC
        );
        return bookAppointment;
    } catch (err: any) {
      console.log(" Error from create appointment service --", err);
      throw new HttpException("Something went wrong", HttpStatus.BAD_REQUEST);
    }
  }

  async findAllAppointment(patientid: string) {
    try {
      const getAllAppointmentByPatientId =
        await this.appointmentRepository.getAppointmentByUserid(patientid);
      return getAllAppointmentByPatientId;
    } catch (err) {
      console.log('Error from findAll---', err);
      throw err;
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} appointment`;
  }

  update(id: number, updateAppointmentDto: UpdateAppointmentDto) {
    return `This action updates a #${id} appointment`;
  }

  remove(id: number) {
    return `This action removes a #${id} appointment`;
  }
}
