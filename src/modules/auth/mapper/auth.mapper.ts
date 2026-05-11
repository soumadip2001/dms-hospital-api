import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthMapper {
  toRegisterLoginResponse(data: any) {
    return {
      user: {
        id: data.user.id,
        email: data.user.email,
        phone: data.user.phone,
        isactive: data.user.is_active,
      },
      userrole: [
        { id: data.role.id, role: data.role.role, orgid: data.role.org_id },
      ],
      ...(data.organization ? { organization: data.organization } : {}),

      token: {
        accesstoken: data.token.access_token,
        refreshtoken: data.token.refresh_token,
      },
    };
  }
}
