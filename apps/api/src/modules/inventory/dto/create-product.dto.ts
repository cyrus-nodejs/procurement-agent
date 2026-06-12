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
  minimumStock!: number;

  @IsString()
  @IsNotEmpty()
  supplierId!: string;


}
