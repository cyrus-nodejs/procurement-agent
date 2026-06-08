import { Injectable } from '@nestjs/common';

import {
  InjectModel,
} from '@nestjs/mongoose';

import {
  Model,
} from 'mongoose';

import {
  Report,
} from '../../schemas/report.schema';





@Injectable()
export class ReportsService {
  constructor(
    @InjectModel(
      Report.name,
    )
    private readonly model:
      Model<Report>,
  ) {}

  async generate(
    summary: string,
    score: number,
  ) {
    return this.model.create({
      title:
        'Operations Report',
      summary,
      healthScore: score,
    });
  }

  findAll() {
    return this.model.find();
  }
}