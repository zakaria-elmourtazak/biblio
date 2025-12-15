import { Injectable } from '@nestjs/common';
import { LoginResponseDto } from './response';
import { LoginRequestDto } from './request';
import { AuthService } from 'src/auth/_business/auth.service';

@Injectable()
export class LoginUseCase {
  constructor(private authService: AuthService) {}

  async run(data: LoginRequestDto): Promise<LoginResponseDto> {
    const user = await this.authService.login(data.username, data.password);

    return LoginResponseDto.from(user);
  }
}
