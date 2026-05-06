import { Role } from '../models/domain.models';

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface LoginResponseDto {
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: Role;
    organizationId: string | null;
    allowedOrganizationIds: string[];
  };
}

export interface OrganizationSelectionDto {
  organizationId: string;
}
