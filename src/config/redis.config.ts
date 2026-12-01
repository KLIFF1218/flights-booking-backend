import type { ConfigService } from '@nestjs/config';
import type { RedisOptions } from 'ioredis';

const redisConfig = (configService: ConfigService): RedisOptions => {
  const password = configService.get<string>('REDIS_PASSWORD');
  const port = Number(configService.getOrThrow<string>('REDIS_PORT'));

  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    throw new Error(`Invalid REDIS_PORT: ${port}`);
  }

  return {
    host: configService.getOrThrow<string>('REDIS_HOST'),
    port,
    ...(password ? { password } : {}),
  };
};

export { redisConfig };
