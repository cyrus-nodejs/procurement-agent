import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ForecastingService } from './forecasting.service';
import {CreateForecastDto} from './dto/create-forecasting.dto'

@Controller('forecasts')
export class ForecastingController {
  constructor(
    private readonly foreCastingService:
      ForecastingService,
  ) {}

  @Get(':productId')
  async getForecast(
    @Param('productId')
    productId: string,
  ) {
    return this.foreCastingService.getForecast(
      productId,
    );
  }

  @Post()
  async generateForecast(
    @Body()
    dto: CreateForecastDto,
  ) {
    return this.foreCastingService.generateForecast(
      dto,
    );
  }
  @Post()
  calculate(
    @Body()
    body: any,
  ) {
    return this.foreCastingService.calculate(
      body.currentStock,
      body.averageDailySales,
    );
  }
}