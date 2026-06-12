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

    async assessRisk(productId:string) {
     const product =
      await this.repo.findById(
        productId,
      );

    if (!product) {
      throw new NotFoundException(
        'Product not found',
      );
    }

    const stockoutDays =
      Math.floor(
        product.currentStock /
          product.averageDailySales,
      );

    let riskLevel =
      'LOW';

    if (
      stockoutDays <= 3
    ) {
      riskLevel =
        'HIGH';
    } else if (
      stockoutDays <= 7
    ) {
      riskLevel =
        'MEDIUM';
    }

    return {
      productId:
        product._id,

      productName:
        product.name,

      currentStock:
        product.currentStock,

      averageDailySales:
        product.averageDailySales,

      stockoutDays,

      riskLevel,

      reason:
        stockoutDays <= 3
          ? 'Expected stock depletion within 3 days'
          : stockoutDays <= 7
          ? 'Expected stock depletion within 7 days'
          : 'Inventory levels healthy',
    };
  
  }
 
   async findById(productId:string) {
    return  await this.repo.findById(
        productId,
      );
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