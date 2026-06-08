import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InventoryRepository } from './inventory.repository';
import { CreateProductDto } from './dto/create-product.dto';

@Injectable()
export class InventoryService {
  constructor(
    private readonly repo: InventoryRepository,
  ) {}

  async createProduct(
    dto: CreateProductDto,
  ) {
    const existingProduct =
      await this.repo.findByName(dto.name);

    if (existingProduct) {
      throw new ConflictException(
        `Product "${dto.name}" already exists`,
      );
    }

    return this.repo.create(dto);
  }

  async getInventory() {
    return this.repo.findAll();
  }

  async getLowStockProducts() {
    const products =
      await this.repo.findLowStock();

    if (!products.length) {
      throw new NotFoundException(
        'No low-stock products found',
      );
    }

    return products;
  }
}