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

import {
  CreateAgentActionDto,
} from './dto/create-agent-action.dto';

@Injectable()
export class AgentActionService {
  constructor(
    @InjectModel(
      AgentAction.name,
    )
    private readonly model:
      Model<AgentAction>,
  ) {}

  async create(
    dto: CreateAgentActionDto,
  ) {
    return this.model.create(
      dto,
    );
  }

  async findAll() {
    return this.model
      .find()
      .sort({
        createdAt: -1,
      });
  }
}
