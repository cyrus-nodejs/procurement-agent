import Redis from 'ioredis';

import {
  Injectable,
} from '@nestjs/common';

@Injectable()
export class RedisService {
  readonly client: Redis;

  constructor() {
    this.client = new Redis({
      host:
        process.env.REDIS_HOST,

      port: Number(
        process.env.REDIS_PORT,
      ),
    });
  }
}