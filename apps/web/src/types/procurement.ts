export interface ProcurementTask {
  _id: string;

  productId: string;

  quantity: number;

  status:
    | 'pending'
    | 'approved'
    | 'completed';
}