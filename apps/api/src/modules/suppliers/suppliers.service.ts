import { Injectable } from '@nestjs/common';
import {SupplierRepository} from './suppliers.repository'

@Injectable()
export class SuppliersService {
  constructor(
    private readonly repo:
      SupplierRepository,
  ) {}

  create(dto: any) {
    return this.repo.create(dto);
  }

  findAll() {
    return this.repo.findAll();
  }

    findById(supplierId:string) {
    return this.repo.findById(supplierId);
  }
}
