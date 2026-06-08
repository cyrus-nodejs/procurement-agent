import { Injectable } from '@nestjs/common';

import {
  InjectModel,
} from '@nestjs/mongoose';

import {
  Model,
} from 'mongoose';

import {ProcurementTask} from '../../schemas/procurement-task.schema'

@Injectable()
export class ProcurementRepository {
  constructor(
    @InjectModel(
      ProcurementTask.name,
    )
    private readonly model:
      Model<ProcurementTask>,
  ) {}

  create(data: any) {
    return this.model.create(data);
  }

  findAll() {
    return this.model.find();
  }
}