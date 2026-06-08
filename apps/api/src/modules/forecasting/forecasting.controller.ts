import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ForecastingService } from './forecasting.service';


@Controller('forecasts')
export class ForecastingController {
  constructor(
    private readonly service:
      ForecastingService,
  ) {}

  @Post()
  calculate(
    @Body()
    body: any,
  ) {
    return this.service.calculate(
      body.currentStock,
      body.averageDailySales,
    );
  }
}