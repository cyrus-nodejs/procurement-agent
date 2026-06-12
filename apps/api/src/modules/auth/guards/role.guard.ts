import {
  CanActivate,
  ExecutionContext,
  Injectable,
} from '@nestjs/common';

import {
  Reflector,
} from '@nestjs/core';

@Injectable()
export class RolesGuard
implements CanActivate {
  constructor(
    private reflector:
      Reflector,
  ) {}

  canActivate(
    context:
      ExecutionContext,
  ) {
    const requiredRoles =
      this.reflector.get(
        'roles',
        context.getHandler(),
      );

    if (!requiredRoles)
      return true;

    const request =
      context
        .switchToHttp()
        .getRequest();

    return requiredRoles.includes(
      request.user.role,
    );
  }
}