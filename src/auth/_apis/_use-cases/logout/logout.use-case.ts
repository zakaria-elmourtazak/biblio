import { Injectable } from '@nestjs/common';
import { LogOutResponseDto } from './response';
import { LogOutRequestDto } from './request';
import { AuthService } from 'src/auth/_business/auth.service';

@Injectable()
export class LogOutUseCase {
  constructor(private authService: AuthService) {}

  async run(data: LogOutRequestDto): Promise<LogOutResponseDto> {
    const result = await this.authService.logout(data.refreshToken);

    return LogOutResponseDto.from(result);
  }
}
