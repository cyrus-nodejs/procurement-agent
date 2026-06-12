export interface RiskAssessment {
  productId: string;

  riskLevel:
    | 'LOW'
    | 'MEDIUM'
    | 'HIGH';

  score: number;
}