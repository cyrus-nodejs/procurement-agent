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
  Supplier,
} from '../../schemas/supplier.schema';


@Injectable()
export class SupplierRepository {
  constructor(
    @InjectModel(
      Supplier.name,
    )
    private readonly model:
      Model<Supplier>,
  ) {}

  create(data: any) {
    return this.model.create(data);
  }

  findAll() {
    return this.model.find().lean();
  }

  findById(supplierId:string) {
    return this.model.findById(supplierId);
  }
}