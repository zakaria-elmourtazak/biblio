import { Injectable } from '@nestjs/common';
import { KeycloakService } from 'src/keycloak/keycloak.service';
import { DeleteUserResponseDto } from './response';

@Injectable()
export class DeleteUserUseCase {
  constructor(private keycloakService: KeycloakService) {}
  async run(data: { id: string }): Promise<DeleteUserResponseDto> {
    const user = await this.keycloakService.deleteUser(data.id);

    return DeleteUserResponseDto.from(user);
  }
}
