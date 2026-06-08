import { Injectable } from '@nestjs/common';

import {
  InjectModel,
} from '@nestjs/mongoose';

import {
  Model,
} from 'mongoose';

import {
  AgentAction,
} from '../../schemas/agent-action.schema';


@Injectable()
export class AgentActionService {
  constructor(
    @InjectModel(
      AgentAction.name,
    )
    private readonly model:
      Model<AgentAction>,
  ) {}

  log(data: any) {
    return this.model.create(data);
  }

  findAll() {
    return this.model.find();
  }
}
