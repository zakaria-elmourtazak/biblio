import { Module } from '@nestjs/common';
import { CreateUserUseCase } from './_apis/_use-cases/register/create-user.use-case';
import { AuthController } from './_apis/auth.controller';
import { AuthService } from './_business/auth.service';
import { LoginUseCase } from './_apis/_use-cases/login/login.use-case';
import { LogOutUseCase } from './_apis/_use-cases/logout/logout.use-case';
import { KeycloakServiceModule } from 'src/keycloak/keycloak.module';
import { RefreshTokenUseCase } from './_apis/_use-cases/refresh-token/refresh-token.use-case';

const USECASES = [
  CreateUserUseCase,
  LoginUseCase,
  LogOutUseCase,
  RefreshTokenUseCase,
];
@Module({
  imports: [KeycloakServiceModule],
  controllers: [AuthController],
  providers: [AuthService, ...USECASES],
})
export class authModule {}
