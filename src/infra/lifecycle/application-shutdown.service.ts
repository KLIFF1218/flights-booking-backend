import { Injectable, BeforeApplicationShutdown, OnApplicationShutdown } from '@nestjs/common';
import { Logger } from 'nestjs-pino';

@Injectable()
export class ApplicationShutdownService
  implements BeforeApplicationShutdown, OnApplicationShutdown
{
  constructor(private readonly logger: Logger) {}

  beforeApplicationShutdown(signal?: string): void {
    this.logger.log({ signal: signal ?? 'unknown' }, 'Application shutdown initiated');
  }

  onApplicationShutdown(signal?: string): void {
    this.logger.log({ signal: signal ?? 'unknown' }, 'Application shutdown completed');
  }
}
