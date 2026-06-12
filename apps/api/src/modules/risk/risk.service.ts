import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { InventoryService } from '../inventory/inventory.service';

import {
  RiskAssessment,
  RiskAssessmentDocument,
} from "../../schemas/risk-assessment.schema";

@Injectable()
export class RiskService {
  constructor(
    private readonly inventoryService: InventoryService,

    @InjectModel(RiskAssessment.name)
    private riskModel: Model<RiskAssessmentDocument>,
  ) {}

  async assessRisk(productId: string) {
    const inventory =
      await this.inventoryService.getInventory();

    const product =
      inventory.find(
        (p) =>
          p._id.toString() === productId,
      );

    if (!product) {
      throw new Error(
        `Product ${productId} not found in inventory`,
      );
    }

    const riskData =
      this.calculateRisk(product);

    const assessment =
      await this.riskModel.create({
        productId,
        riskLevel:
          riskData.riskLevel,
        reason: riskData.reason,
        stockoutDate:
          riskData.stockoutDate,
      });

    return {
      productId,
      risk: riskData.riskLevel,
      reason: riskData.reason,
      stockoutDate:
        riskData.stockoutDate,
      id: assessment._id,
    };
  }


  async assessAllRisks() {
    const inventory =
      await this.inventoryService.getInventory();

    const results = await Promise.all(
      inventory.map((product) => {
        const risk =
          this.calculateRisk(product);

        return this.riskModel.create({
          productId: product._id.toString(),
          riskLevel: risk.riskLevel,
          reason: risk.reason,
          stockoutDate:
            risk.stockoutDate,
        });
      }),
    );

    return results;
  }


  private calculateRisk(product: any) {
 

    const quantity = product.quantity ?? 0;
    const reorderLevel =
      product.reorderLevel ?? 10;

  
    const burnRate = this.estimateBurnRate(
      product,
    );

    const daysLeft =
      burnRate > 0
        ? Math.floor(
            quantity / burnRate,
          )
        : 999;

    let riskLevel:
      | 'LOW'
      | 'MEDIUM'
      | 'HIGH';

    if (quantity <= reorderLevel) {
      riskLevel = 'HIGH';
    } else if (daysLeft <= 7) {
      riskLevel = 'MEDIUM';
    } else {
      riskLevel = 'LOW';
    }

    
    const reason =
      this.generateReason(
        quantity,
        daysLeft,
        reorderLevel,
      );

  
    const stockoutDate =
      this.calculateStockoutDate(
        daysLeft,
      );

    return {
      riskLevel,
      reason,
      stockoutDate,
      daysLeft,
    };
  }


  private estimateBurnRate(product: any) {
 

    return Math.max(
      1,
      Math.floor(Math.random() * 3),
    );
  }

  private generateReason(
    quantity: number,
    daysLeft: number,
    reorderLevel: number,
  ) {
    if (quantity <= reorderLevel) {
      return `Critical stock: quantity (${quantity}) is below reorder level (${reorderLevel})`;
    }

    if (daysLeft <= 3) {
      return `High depletion risk: stock will last ~${daysLeft} days`;
    }

    if (daysLeft <= 7) {
      return `Moderate risk: stock will last ~${daysLeft} days`;
    }

    return `Low risk: stable inventory levels`;
  }

  private calculateStockoutDate(
    daysLeft: number,
  ) {
    const date = new Date();
    date.setDate(
      date.getDate() + daysLeft,
    );
    return date;
  }
}