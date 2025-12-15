import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import KcAdminClient from 'keycloak-admin';
import { UserEntity } from 'src/users/_business/user.entity';
import { UserRepo } from 'src/users/_business/user.repo';

@Injectable()
export class KeycloakService {
  private keyclockBaseUrl: string;
  private keyclockUser: string;
  private keyclockPassword: string;
  private keyclockRealm: string;
  private kcAdminClient: KcAdminClient;
  private clientSecret: string;
  constructor(
    private readonly configService: ConfigService,
    // @Inject(forwardRef(() => UserRepo))
    private userRepo: UserRepo,
  ) {
    this.keyclockBaseUrl = this.configService.get<string>('KEYCLOAK_BASE_URL');
    this.keyclockUser = this.configService.get<string>('KEYCLOAK_USER');
    this.keyclockPassword = this.configService.get<string>('KEYCLOAK_PASSWORD');
    this.keyclockRealm = this.configService.get<string>('KEYCLOAK_REALM');
    this.clientSecret = this.configService.get<string>(
      'KEYCLOAK_CLIENT_SECRET',
    );
    this.kcAdminClient = new KcAdminClient({
      baseUrl: this.keyclockBaseUrl,
      realmName: this.keyclockRealm,
    });
  }

  private async authenticate() {
    await this.kcAdminClient.auth({
      username: this.keyclockUser,
      password: this.keyclockPassword,
      grantType: 'password',
      clientId: 'admin-cli',
      clientSecret: this.clientSecret,
    });
  }

  async deleteUser(id: string) {
    try {
      await this.authenticate();
      const user = await this.findUser(id);
      if (!user) {
        throw new NotFoundException('User not found');
      }
      await this.kcAdminClient.users.del({
        id,
        realm: this.keyclockRealm,
      });
      await this.userRepo.delete(id);
      return user;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async createUser(username: string, email: string, password: string) {
    try {
      await this.authenticate();
      const user = await this.kcAdminClient.users.create({
        username,
        realm: this.keyclockRealm,
        email,
        enabled: true,
        credentials: [
          {
            type: 'password',
            value: password,
            temporary: false,
          },
        ],
      });
      const userDb = await this.userRepo.create({
        id: user.id,
        username,
        email,
        realm: this.keyclockRealm,
      });
      return userDb;
    } catch (error) {
      console.log(error);
      throw new InternalServerErrorException(error);
    }
  }

  async findUser(id: string) {
    try {
      await this.authenticate();
      return this.kcAdminClient.users.findOne({
        realm: this.keyclockRealm,
        id,
      });
    } catch (error) {
      switch (error.status) {
        case 404:
          throw new NotFoundException(error);
        default:
          throw new InternalServerErrorException(error);
      }
    }
  }

  async updateUser(id: string, data: Partial<UserEntity>) {
    try {
      await this.authenticate();
      const user = await this.findUser(id);
      if (!user) {
        throw new NotFoundException('User not found');
      }
      await this.kcAdminClient.users.update(
        { id: user.id, realm: this.keyclockRealm },
        {
          ...user,
          username: data.username || user.username,
          email: data.email || user.email,
        },
      );
      const updatedUser = await this.userRepo.update(id, {
        username: data.username,
        email: data.email,
      });
      return updatedUser;
    } catch (error) {
      throw new InternalServerErrorException(error);
    }
  }

  async login(username: string, password: string) {
    try {
      await this.authenticate();
      return this.kcAdminClient.auth({
        username,
        password,
        grantType: 'password',
        clientId: 'admin-cli',
      });
    } catch (error) {
      throw new UnauthorizedException(error);
    }
  }
}
