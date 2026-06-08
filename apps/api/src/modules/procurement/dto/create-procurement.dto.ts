import {
  IsString,
  IsNumber,
} from 'class-validator';

export class CreateProcurementDto {
  @IsString()
  productId!: string;

  @IsString()
  supplierId!: string;

  @IsNumber()
  quantity!: number;

  @IsString()
  reason!: string;
}