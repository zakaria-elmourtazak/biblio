import { Controller, Post, Body } from '@nestjs/common';
import { CreateUserRequestDto } from './_use-cases/register/request';
import { CreateUserUseCase } from './_use-cases/register/create-user.use-case';
import { LoginUseCase } from './_use-cases/login/login.use-case';
import { LogOutUseCase } from './_use-cases/logout/logout.use-case';
import { LogOutRequestDto } from './_use-cases/logout/request';
import { Public } from 'src/decorators/public-meta-data.decorators';
import { RefreshRequestDto } from './_use-cases/refresh-token/request';
import { RefreshTokenUseCase } from './_use-cases/refresh-token/refresh-token.use-case';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly crateUserUseCase: CreateUserUseCase,
    private readonly LoginUseCase: LoginUseCase,
    private readonly logOutUseCase: LogOutUseCase,
    private readonly refreshTokenUseCase: RefreshTokenUseCase,
  ) {}

  @Post('login')
  @Public()
  login(@Body() data: any) {
    return this.LoginUseCase.run(data);
  }

  @Post('/register')
  @Public()
  register(@Body() createUserDto: CreateUserRequestDto) {
    return this.crateUserUseCase.run(createUserDto);
  }

  @Post('logout')
  @Public()
  logout(@Body() logOutUseCase: LogOutRequestDto) {
    return this.logOutUseCase.run(logOutUseCase);
  }

  @Post('refresh')
  @Public()
  refreshToken(@Body() data: RefreshRequestDto) {
    return this.refreshTokenUseCase.run(data);
  }
}
