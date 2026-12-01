import { UnauthorizedException, createParamDecorator } from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
import type { User } from '@prisma/client';
import type { Request } from 'express';

export const Authorized = createParamDecorator(
  (data: keyof User | undefined, ctx: ExecutionContext) => {
    const req = ctx.switchToHttp().getRequest<Request & { user?: User }>();

    const user = req.user;

    if (!user) {
      throw new UnauthorizedException('User is not authorized');
    }

    if (data === undefined) {
      return user;
    }

    if (!(data in user)) {
      throw new Error(`Authorized: unknown user field "${String(data)}"`);
    }

    return user[data];
  },
);
