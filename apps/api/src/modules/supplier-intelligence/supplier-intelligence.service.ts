import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";


import {SuppliersService} from '../suppliers/suppliers.service'
import {
  SupplierPerformance,
  SupplierPerformanceDocument,
} from "../../schemas/supplier-performance.schema";

type RankedSupplier = {
  supplierId: string;
  name: string;
  score: number;
  breakdown: {
    delivery: number;
    quality: number;
    price: number;
    reliability: number;
  };
};

@Injectable()
export class SupplierIntelligenceService {
  constructor(
     private readonly supplierService:
      SuppliersService,

    @InjectModel(SupplierPerformance.name)
    private performanceModel: Model<SupplierPerformanceDocument>
  ) {}

  async rankSuppliers(): Promise<RankedSupplier[]> {
    const [suppliers, performances] = await Promise.all([
      this.supplierService.findAll(),
      this.performanceModel.find().lean(),
    ]);

    const performanceMap = new Map(performances.map((p) => [p.supplierId, p]));

    const ranked: RankedSupplier[] = suppliers.map((supplier) => {
      const p = performanceMap.get(supplier._id.toString());

      const perf = {
        averageDeliveryDays: p?.averageDeliveryDays ?? 0,
        lateDeliveries: p?.lateDeliveries ?? 0,
        qualityScore: p?.qualityScore ?? 0,
        priceScore: p?.priceScore ?? 0,
        reliabilityScore: p?.reliabilityScore ?? 0,
      };

      // scoring functions (0–100 normalization)
      const deliveryScore = Math.max(
        0,
        100 - perf.averageDeliveryDays * 5 - perf.lateDeliveries * 10
      );

      const qualityScore = perf.qualityScore;

      const priceScore = perf.priceScore;

      const reliabilityScore = perf.reliabilityScore;

      // weighted final score
      const score =
        deliveryScore * 0.3 +
        qualityScore * 0.25 +
        priceScore * 0.2 +
        reliabilityScore * 0.25;

      return {
        supplierId: supplier._id.toString(),
        name: supplier.name,
        score: Math.round(score),
        breakdown: {
          delivery: deliveryScore,
          quality: qualityScore,
          price: priceScore,
          reliability: reliabilityScore,
        },
      };
    });

    // sort best suppliers first
    return ranked.sort((a, b) => b.score - a.score);
  }

  async getTopSuppliers(limit = 5) {
    const ranked = await this.rankSuppliers();

    return ranked.slice(0, limit);
  }

  
}
