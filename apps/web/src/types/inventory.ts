export interface Product {
  _id: string;

  name: string;

  sku: string;

  currentStock: number;

  minimumStock: number;

  supplierId: string;

  averageDailySales: number;
}