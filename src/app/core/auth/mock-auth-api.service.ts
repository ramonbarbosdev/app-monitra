import { Injectable } from '@angular/core';
import { LoginRequestDto, LoginResponseDto } from './auth.dto';
import { MockApiService } from '../services/mock-api.service';

@Injectable({ providedIn: 'root' })
export class MockAuthApiService {
  constructor(private readonly mockApi: MockApiService) {}

  async login(payload: LoginRequestDto): Promise<LoginResponseDto> {
    await new Promise((resolve) => setTimeout(resolve, 700));
    const user = (await this.mockApi.listUsers()).find(
      (item) => item.email.toLowerCase() === payload.email.trim().toLowerCase()
    );

    const validPassword = payload.password === '123456';
    if (!user || !validPassword) {
      throw new Error('Email ou senha inválidos.');
    }

    return {
      accessToken: `mock-token-${user.id}`,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        organizationId: user.organizationId,
        allowedOrganizationIds: user.allowedOrganizationIds
      }
    };
  }
}
