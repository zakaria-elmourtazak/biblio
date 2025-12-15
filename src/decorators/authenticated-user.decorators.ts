import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { jwtDecode } from 'jwt-decode';

export const AuthenticatedUser = createParamDecorator(
  (data: any, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const access_token = request.headers['authorization'];
    if (access_token) {
      const authenticatedUser: any = jwtDecode(access_token);
      // const appId = authenticatedUser['azp'];
      const result = authenticatedUser['sub'];

      return result;
    } else {
      return null;
    }
  },
);
