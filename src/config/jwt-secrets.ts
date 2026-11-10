import type { ConfigService } from '@nestjs/config';

export function getJwtAccessSecret(config: ConfigService): string {
  const value = config.get<string>('JWT_ACCESS_SECRET') || config.get<string>('JWT_SECRET');

  if (!value) {
    throw new Error('Missing JWT secret: set either "JWT_ACCESS_SECRET" or "JWT_SECRET"');
  }

  return value;
}

export function getJwtRefreshSecret(config: ConfigService): string {
  const value = config.get<string>('JWT_REFRESH_SECRET') || config.get<string>('JWT_SECRET');

  if (!value) {
    throw new Error('Missing JWT secret: set either "JWT_REFRESH_SECRET" or "JWT_SECRET"');
  }

  return value;
}
