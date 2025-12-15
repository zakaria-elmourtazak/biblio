import { forwardRef, Module } from '@nestjs/common';
import { CreateUserUseCase } from './_apis/_use-cases/create user/create-user.use-case';
import { UsersController } from './_apis/users.controller';
import { UsersService } from './_business/users.service';
import { KeycloakServiceModule } from 'src/keycloak/keycloak.module';
import { FindUserByIdUseCase } from './_apis/_use-cases/fin user/find-user-by-id.use-case';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './_business/user.entity';
import { UserRepo } from './_business/user.repo';
import { FindAllUsersUseCase } from './_apis/_use-cases/find all users/find-users.use-case';
import { DeleteUserUseCase } from './_apis/_use-cases/delete user/delete-user.use-case';
import { UpdateUserUseCase } from './_apis/_use-cases/update-user/update-user.use-case';
@Module({
  imports: [
    forwardRef(() => KeycloakServiceModule),
    TypeOrmModule.forFeature([UserEntity]),
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    CreateUserUseCase,
    FindUserByIdUseCase,
    UserRepo,
    FindAllUsersUseCase,
    UpdateUserUseCase,
    DeleteUserUseCase,
  ],
  exports: [UsersService, UserRepo],
})
export class UsersModule {}
