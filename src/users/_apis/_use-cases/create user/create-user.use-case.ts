import { Injectable } from '@nestjs/common';
import { CreateUserResponseDto } from './response';
import { CreateUserRequestDto } from './request';
import { KeycloakService } from 'src/keycloak/keycloak.service';

@Injectable()
export class CreateUserUseCase {
  constructor(private keyclockService: KeycloakService) {}

  async run(data: CreateUserRequestDto): Promise<CreateUserResponseDto> {
    const profileResult = await this.keyclockService.createUser(
      data.username,
      data.email,
      data.password,
    );

    return CreateUserResponseDto.from(profileResult);
  }
}
