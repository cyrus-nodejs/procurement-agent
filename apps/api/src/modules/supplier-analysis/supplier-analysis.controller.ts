import { Controller } from '@nestjs/common';
import { SupplierAnalysisService } from './supplier-analysis.service';

@Controller('supplier-analysis')
export class SupplierAnalysisController {
  constructor(private readonly supplierAnalysisService: SupplierAnalysisService) {}
}
