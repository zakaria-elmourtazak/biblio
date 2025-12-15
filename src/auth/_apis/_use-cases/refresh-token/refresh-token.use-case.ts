import { Injectable } from '@nestjs/common';
import { RefreshResponseDto } from './response';
import { RefreshRequestDto } from './request';
import { AuthService } from 'src/auth/_business/auth.service';

@Injectable()
export class RefreshTokenUseCase {
  constructor(private authService: AuthService) {}

  async run(data: RefreshRequestDto): Promise<RefreshResponseDto> {
    const result = await this.authService.refreshToken(data.refreshToken);

    return RefreshResponseDto.from(result);
  }
}
