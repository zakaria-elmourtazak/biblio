import { forwardRef, Module } from '@nestjs/common';
import { KeycloakService } from './keycloak.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [forwardRef(() => UsersModule)],
  providers: [KeycloakService],
  exports: [KeycloakService],
})
export class KeycloakServiceModule {}
