import { Controller, Get, Post, Body } from '@nestjs/common';
import { AgentActionService } from './agent-action.service';
import { CreateAgentActionDto } from './dto/create-agent-action.dto'


@Controller('agent-actions')
export class AgentActionController {
  constructor(
    private readonly service:
      AgentActionService,
  ) {}

  async create(
    @Body()
    dto: CreateAgentActionDto,
  ) {
    return this.service.create(dto);
  }

  @Get()
  async findAll() {
    return this.service.findAll();
  }
}