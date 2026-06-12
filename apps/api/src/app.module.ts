import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { envConfig } from './config/env.config';
import { RateLimiterMiddleware } from './middlewares/RateLimiterMiddleware';
import { RateLimit, RateLimitSchema } from './schemas/rate-limit.schema';
import { AuthModule } from './modules/auth/auth.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { SuppliersModule } from './modules/suppliers/suppliers.module';
import { ProcurementModule } from './modules/procurement/procurement.module';
import { ForecastingModule } from './modules/forecasting/forecasting.module';
import { ReportsModule } from './modules/reports/reports.module';

import { McpModule } from './modules/mcp/mcp.module';
import { HealthModule } from './modules/health/health.module';
import { UsersModule } from './modules/users/users.module';
import { QueueModule } from './modules/queue/queue.module';
import { RedisModule } from './modules/redis/redis.module';
import { AgentActionModule } from './modules/agent-action/agent-action.module';
import { AuthTokenModule } from './modules/auth-token/auth-token.module';
import { SupplierIntelligenceModule } from './modules/supplier-intelligence/supplier-intelligence.module';
import { RiskModule } from './modules/risk/risk.module';
import { RecommendationModule } from './modules/recommendation/recommendation.module';
import { SupplierAnalysisModule } from './modules/supplier-analysis/supplier-analysis.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [envConfig],
      envFilePath: '.env',
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('db.uri'),
      }),
      inject: [ConfigService],
    }),
    MongooseModule.forFeature([
      { name: RateLimit.name, schema: RateLimitSchema },
    ]),
    AuthModule,
    InventoryModule,
    SuppliersModule,
    ProcurementModule,
    ForecastingModule,
    ReportsModule,

    McpModule,
    HealthModule,
    UsersModule,
    QueueModule,
    RedisModule,
    AgentActionModule,
    AuthTokenModule,
    SupplierIntelligenceModule,
    RiskModule,
    RecommendationModule,
    SupplierAnalysisModule,
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(RateLimiterMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
