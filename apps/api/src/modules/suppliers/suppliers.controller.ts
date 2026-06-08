import { Controller, Get, Post, Body } from '@nestjs/common';
import { SuppliersService } from './suppliers.service';


@Controller('suppliers')
export class SupplierController {
  constructor(
    private readonly service:
      SuppliersService,
  ) {}

  @Post()
  create(
    @Body() dto: any,
  ) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}