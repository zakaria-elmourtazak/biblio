// src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class AuthService {
  private keycloakBase: string;
  private realm: string;
  private clientId: string;
  private clientSecret?: string;

  constructor(private configService: ConfigService) {
    this.keycloakBase = this.configService.get<string>('KEYCLOAK_BASE_URL');
    this.realm = this.configService.get<string>('KEYCLOAK_REALM');
    this.clientId = this.configService.get<string>('KEYCLOAK_CLIENT_ID');
    this.clientSecret = this.configService.get<string>(
      'KEYCLOAK_CLIENT_SECRET',
    );
  }
  /** Login to master realm */
  async login(username: string, password: string) {
    try {
      const params = new URLSearchParams();
      params.append('client_id', this.clientId);
      params.append('username', username);
      params.append('password', password);
      params.append('grant_type', 'password');

      // Optional: If using a confidential client in master realm
      if (this.clientSecret) {
        params.append('client_secret', this.clientSecret);
      }

      const res = await axios.post(
        `${this.keycloakBase}/realms/${this.realm}/protocol/openid-connect/token`,
        params,
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
      );

      return res.data;
    } catch (error) {
      throw new UnauthorizedException(error);
    }
  }

  /** Logout from master realm */
  async logout(refreshToken: string) {
    const params = new URLSearchParams();
    params.append('client_id', this.clientId);
    params.append('refresh_token', refreshToken);

    if (this.clientSecret) {
      params.append('client_secret', this.clientSecret);
    }

    await axios.post(
      `${this.keycloakBase}/realms/${this.realm}/protocol/openid-connect/logout`,
      params,
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
    );

    return { message: 'Logged out successfully' };
  }

  async refreshToken(refreshToken: string) {
    const params = new URLSearchParams();
    params.append('client_id', this.clientId);
    params.append('grant_type', 'refresh_token');
    params.append('refresh_token', refreshToken);

    if (this.clientSecret) {
      params.append('client_secret', this.clientSecret);
    }

    const res = await axios.post(
      `${this.keycloakBase}/realms/${this.realm}/protocol/openid-connect/token`,
      params,
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } },
    );

    return res.data;
  }
}
