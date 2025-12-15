import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Delete,
  Patch,
} from '@nestjs/common';
import { CreateUserUseCase } from './_use-cases/create user/create-user.use-case';
import { CreateUserRequestDto } from './_use-cases/create user/request';
import { FindUserByIdUseCase } from './_use-cases/fin user/find-user-by-id.use-case';
import { FindAllUsersUseCase } from './_use-cases/find all users/find-users.use-case';
import { Public } from 'src/decorators/public-meta-data.decorators';
import { UpdateUserRequestDto } from './_use-cases/update-user/request';
import { UpdateUserUseCase } from './_use-cases/update-user/update-user.use-case';
import { DeleteUserUseCase } from './_use-cases/delete user/delete-user.use-case';

@Controller('users')
export class UsersController {
  constructor(
    private readonly crateUserUseCase: CreateUserUseCase,
    private readonly FindUserByIdUseCase: FindUserByIdUseCase,
    private readonly findAllUsersUseCase: FindAllUsersUseCase,
    private updateUserUseCase: UpdateUserUseCase,
    private deleteUserUseCase: DeleteUserUseCase,
  ) {}

  @Post()
  create(@Body() createUserDto: CreateUserRequestDto) {
    return this.crateUserUseCase.run(createUserDto);
  }

  @Delete(':id')
  @Public()
  delete(@Param('id') id: string) {
    return this.deleteUserUseCase.run({ id });
  }

  @Patch(':id')
  @Public()
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserRequestDto) {
    return this.updateUserUseCase.run(id, updateUserDto);
  }

  @Get()
  @Public()
  findAll() {
    return this.findAllUsersUseCase.run();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.FindUserByIdUseCase.run({
      id,
    });
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
  //   return this.usersService.update(+id, updateUserDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.usersService.remove(+id);
  // }
}
