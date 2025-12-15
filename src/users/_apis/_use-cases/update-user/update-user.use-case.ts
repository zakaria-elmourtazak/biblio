import { Injectable } from '@nestjs/common';
import { UpdateUserResponseDto } from './response';
import { UpdateUserRequestDto } from './request';
import { KeycloakService } from 'src/keycloak/keycloak.service';

@Injectable()
export class UpdateUserUseCase {
  constructor(private keyclockService: KeycloakService) {}

  async run(
    id: string,
    data: UpdateUserRequestDto,
  ): Promise<UpdateUserResponseDto> {
    const profileResult = await this.keyclockService.updateUser(id, {
      username: data.username,
      email: data.email,
    });

    return UpdateUserResponseDto.from(profileResult);
  }
}
