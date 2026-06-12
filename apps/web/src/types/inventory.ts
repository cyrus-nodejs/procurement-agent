export interface Product {
  _id: string;

  name: string;

  sku: string;

  currentStock: number;

  minimumStock: number;

  supplierId: string;

  averageDailySales: number;
}


export interface InventoryItem {
  _id: string;

  name: string;

  currentStock: number;

  minimumStock: number;

  supplierId: string;
}