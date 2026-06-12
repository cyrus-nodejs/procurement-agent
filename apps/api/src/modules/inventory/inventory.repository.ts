import {
  Injectable,
} from '@nestjs/common';

import {
  InjectModel,
} from '@nestjs/mongoose';

import {
  Model,
} from 'mongoose';

import {
  Product,
} from '../../schemas/product.schema';
import {CreateProductDto } from './dto/create-product.dto'


@Injectable()
export class InventoryRepository {
  constructor(
    @InjectModel(Product.name)
    private readonly model:
      Model<Product>,
  ) {}

  create(data: CreateProductDto) {
    return this.model.create(data);
  }

  findAll() {
    return this.model.find();
  }

    findByName(name: string) {
    return this.model.findOne({ name });
  }

    async findById(productId:string) {
    return  await this.model.findById(
        productId,
      );

  }

  findLowStock() {
    return this.model.find({
      $expr: {
        $lt: [
          '$currentStock',
          '$minimumStock',
        ],
      },
    });
  }
}