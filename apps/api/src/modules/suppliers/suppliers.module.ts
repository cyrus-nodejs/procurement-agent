import { Module } from '@nestjs/common';
import { SuppliersService } from './suppliers.service';
import { SupplierController } from './suppliers.controller';

@Module({
  controllers: [SupplierController],
  providers: [SuppliersService],
})
export class SuppliersModule {}
