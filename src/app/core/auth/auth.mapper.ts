import { AppUser } from '../models/domain.models';
import { LoginResponseDto } from './auth.dto';

export class AuthMapper {
  static toUser(response: LoginResponseDto): AppUser {
    return {
      id: response.user.id,
      name: response.user.name,
      email: response.user.email,
      role: response.user.role,
      organizationId: response.user.organizationId,
      allowedOrganizationIds: response.user.allowedOrganizationIds,
      active: true
    };
  }
}
