import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';
import {InventoryService} from '../inventory/inventory.service'
import {CreateProductDto} from './dto/create-product.dto'
@Controller('inventory')
export class InventoryController {
  constructor(
    private readonly service:
      InventoryService,
  ) {}

  @Post()
  create(
    @Body()
    dto: CreateProductDto,
  ) {
    return this.service.createProduct(
      dto,
    );
  }

  @Get()
  findAll() {
    return this.service.getInventory();
  }

  @Get('low-stock')
  lowStock() {
    return this.service
      .getLowStockProducts();
  }
}