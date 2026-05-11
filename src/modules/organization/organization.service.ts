import { Injectable } from '@nestjs/common';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { OrganizationRepository } from './organization.repository';
import { OrgTypeEnum } from '../../config/config.enum';

@Injectable()
export class OrganizationService {
  constructor(private orgRepository: OrganizationRepository) {}
  create(createOrganizationDto: CreateOrganizationDto) {
    return 'This action adds a new organization';
  }

  async findAllOrganizationByType(orgTypes: OrgTypeEnum) {
    try {
      const getAllOrg =
        await this.orgRepository.getOrganizationInfoByTypes(orgTypes);
      return getAllOrg;
    } catch (err) {
      throw err;
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} organization`;
  }

  update(id: number, updateOrganizationDto: UpdateOrganizationDto) {
    return `This action updates a #${id} organization`;
  }

  remove(id: number) {
    return `This action removes a #${id} organization`;
  }
}
