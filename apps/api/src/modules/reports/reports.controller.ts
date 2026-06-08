import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(
    private readonly service:
      ReportsService,
  ) {}

  @Post()
  create(
    @Body()
    body: any,
  ) {
    return this.service.generate(
      body.summary,
      body.healthScore,
    );
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}