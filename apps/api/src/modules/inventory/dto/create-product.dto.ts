import { IsString, IsNotEmpty, IsNumber, Min, IsBoolean, IsOptional } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  sku!: string;

  @IsNumber()
  @Min(0)
  currentStock!: number;

  @IsNumber()
  @Min(0)
  minimumStock!: number;

  @IsString()
  @IsNotEmpty()
  supplierId!: string;

  @IsNumber()
  @Min(0)
  averageDailySales!: number;

  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
