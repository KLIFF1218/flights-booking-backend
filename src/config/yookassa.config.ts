import type { ConfigService } from '@nestjs/config';
import type { YookassaModuleOptions } from 'nestjs-yookassa';

const YOOKASSA_BOOTSTRAP_SHOP_ID = 'disabled';
const YOOKASSA_BOOTSTRAP_API_KEY = 'disabled';

type Credentials = { shopId: string; apiKey: string };

function readCredential(configService: ConfigService, key: string): string | undefined {
  return configService.get<string>(key)?.trim() || undefined;
}

function readCredentials(configService: ConfigService): Credentials | undefined {
  const shopId = readCredential(configService, 'YOOKASSA_SHOP_ID');
  const apiKey = readCredential(configService, 'YOOKASSA_API_KEY');

  if (!shopId || !apiKey) {
    return undefined;
  }

  if (shopId.startsWith('YOUR_') || apiKey.startsWith('YOUR_')) {
    return undefined;
  }

  if (shopId === YOOKASSA_BOOTSTRAP_SHOP_ID || apiKey === YOOKASSA_BOOTSTRAP_API_KEY) {
    return undefined;
  }

  return { shopId, apiKey };
}

export function isYookassaConfigured(configService: ConfigService): boolean {
  return readCredentials(configService) !== undefined;
}

export const getYookassaConfig = (configService: ConfigService): YookassaModuleOptions => {
  const credentials = readCredentials(configService);

  if (credentials) {
    return credentials;
  }

  return {
    shopId: YOOKASSA_BOOTSTRAP_SHOP_ID,
    apiKey: YOOKASSA_BOOTSTRAP_API_KEY,
  };
};
