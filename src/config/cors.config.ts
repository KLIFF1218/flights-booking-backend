import type { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import type { ConfigService } from '@nestjs/config';

export const getCorsConfig = (configService: ConfigService): CorsOptions => {
  const corsValue = configService.getOrThrow<string>('HTTP_CORS');

  const origins = corsValue
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (origins.length === 0) {
    throw new Error('HTTP_CORS must contain at least one origin');
  }

  return {
    origin: origins,
    credentials: true,
  };
};
