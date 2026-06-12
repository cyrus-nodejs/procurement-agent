import { Injectable } from '@nestjs/common';
import {ProcurementRepository} from './procurement.repository'
import { CreateProcurementDto } from './dto/create-procurement.dto';

@Injectable()
export class ProcurementService {
  constructor(
    private readonly repo:
      ProcurementRepository,
  ) {}

  createTask(dto: CreateProcurementDto ) {
    return this.repo.create(dto);
  }

  findAll() {
    return this.repo.findAll();
  }

    approveTask(taskId: string,) {
    return this.repo.approveTask(taskId)
    }
}
