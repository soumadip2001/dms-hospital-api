import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Organization } from "./entities/organization.entity";
import { Repository } from "typeorm";
import { OrgTypeEnum } from "../../config/config.enum";

@Injectable()
export class OrganizationRepository {
    constructor(
        @InjectRepository(Organization)
        private organization: Repository<Organization>
    ) {}

    async getOrganizationInfo(orgid: string) {
        try {
            const getOrgInfo = await this.organization.findOne({
                where:{id: orgid},
                select: ['id', 'name', 'registration_no', 'address', 'is_active', 'type']
            })
            return getOrgInfo;
        } catch (err) {
            Logger.error("Error from getOrganizationInfo----", err);
            throw err;
        }
    }

    async getOrganizationInfoByTypes(orgtype: OrgTypeEnum) {
        try {
            const getOrgInfo = await this.organization.find({
                where:{type: orgtype},
                select: ['id', 'name', 'registration_no', 'address', 'is_active', 'type']
            })
            return getOrgInfo;
        } catch (err) {
            Logger.error("Error from getOrganizationInfo----", err);
            throw err;
        }
    }
}