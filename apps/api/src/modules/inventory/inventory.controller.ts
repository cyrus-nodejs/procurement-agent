import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Param

} from '@nestjs/common';
import {InventoryService} from '../inventory/inventory.service'
import {CreateProductDto} from './dto/create-product.dto'
import {JwtAuthGuard} from '../auth/guards/jwt-auth-guard'


@UseGuards(JwtAuthGuard)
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

   @Get(':productId')
  async assessRisk(
    @Param('productId')
    productId: string,
  ) {
    return this.service.assessRisk(
      productId,
    );
  }

  @Get('low-stock')
  lowStock() {
    return this.service
      .getLowStockProducts();
  }
}