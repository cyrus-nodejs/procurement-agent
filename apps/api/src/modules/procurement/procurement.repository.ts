import { Injectable, NotFoundException } from '@nestjs/common';
import {CreateProcurementDto } from './dto/create-procurement.dto'
import {
  InjectModel,
} from '@nestjs/mongoose';

import {
  Model,
} from 'mongoose';

import {ProcurementTask} from '../../schemas/procurement-task.schema'
import {ProcurementStatus} from '../../common/utils/enums.utils'

@Injectable()
export class ProcurementRepository {
  constructor(
    @InjectModel(
      ProcurementTask.name,
    )
    private readonly model:
      Model<ProcurementTask>,
  ) {}

  create(dto: CreateProcurementDto) {
    return this.model.create(dto);
  }

  findAll() {
    return this.model.find();
  }

  
  approveTask(taskId: string,) {
      const task =
       this.model.findByIdAndUpdate(
        taskId,
        {
          status: ProcurementStatus.APPROVED,
          approvedAt:
            new Date(),
        },
        {
          new: true,
        },
      );

    if (!task) {
      throw new NotFoundException(
        'Procurement task not found',
      );
    }

    return {
      message:
        'Procurement task approved',
      task,
    };
  }

  
}
