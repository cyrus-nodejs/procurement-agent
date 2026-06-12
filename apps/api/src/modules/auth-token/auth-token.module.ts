import { Module } from '@nestjs/common';
import { AuthTokenService } from './auth-token.service';
import { AuthTokenController } from './auth-token.controller';
import {RedisModule} from '../redis/redis.module'

@Module({
  imports:[RedisModule],
  controllers: [AuthTokenController],
  providers: [AuthTokenService],
})
export class AuthTokenModule {}
