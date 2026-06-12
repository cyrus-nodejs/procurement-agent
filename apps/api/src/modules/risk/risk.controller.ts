import { Controller, Get, Param } from '@nestjs/common';
import { RiskService } from './risk.service';


@Controller('risk')
export class RiskController {
  constructor(
    private readonly riskService: RiskService,
  ) {}

  @Get(':productId')
  async assessRisk(
    @Param('productId')
    productId: string,
  ) {
    return this.riskService.assessRisk(
      productId,
    );
  }
}