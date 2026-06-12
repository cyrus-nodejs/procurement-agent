export interface ForecastRequest {
  productId: string;
}

export interface ForecastResponse {
  productId: string;
  currentStock: number;
  averageDailySales: number;
  stockoutInDays: number;
}