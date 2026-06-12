import { Injectable } from '@nestjs/common';
import {RedisService} from '../redis/redis.service'

@Injectable()
export class AuthTokenService {
  constructor(
    private readonly redis:
      RedisService,
  ) {}

  async revoke(
    token: string,
  ) {
    await this.redis.client.set(
      `blacklist:${token}`,
      'true',

      'EX',
      86400,
    );
  }

  async isRevoked(
    token: string,
  ) {
    return Boolean(
      await this.redis.client.get(
        `blacklist:${token}`,
      ),
    );
  }
}