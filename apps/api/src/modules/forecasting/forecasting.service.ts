import { Injectable, NotFoundException } from "@nestjs/common";

import { CreateForecastDto } from "./dto/create-forecasting.dto";
import { Forecast, ForecastDocument } from "../../schemas/forecast.schema";

import { InjectModel } from "@nestjs/mongoose";

import { Model } from "mongoose";

@Injectable()
export class ForecastingService {
  constructor(
    @InjectModel(Forecast.name)
    private readonly forecastModel: Model<ForecastDocument>
  ) {}
  async calculate(currentStock: number, averageDailySales: number) {
    const daysUntilStockout = Math.floor(currentStock / averageDailySales);

    return {
      daysUntilStockout,
      recommendedOrderQuantity: averageDailySales * 30,
    };
  }

  async getForecast(productId: string) {
    const forecast = await this.forecastModel.findOne({
      productId,
    });

    if (!forecast) {
      throw new NotFoundException("Forecast not found");
    }

    return forecast;
  }

  async generateForecast(dto: CreateForecastDto) {
    const daysUntilStockout = Math.floor(
      dto.currentStock / dto.averageDailySales
    );

    const recommendedOrderQuantity = dto.averageDailySales * 14;

    const forecast = await this.forecastModel.create({
      productId: dto.productId,

      currentStock: dto.currentStock,

      averageDailySales: dto.averageDailySales,

      daysUntilStockout,

      recommendedOrderQuantity,
    });

    return forecast;
  }
}
