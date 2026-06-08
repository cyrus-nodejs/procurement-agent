import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AgentActionService } from './agent-action.service';
import { CreateAgentActionDto } from './dto/create-agent-action.dto';
import { UpdateAgentActionDto } from './dto/update-agent-action.dto';

@Controller('agent-action')
export class AgentActionController {
  constructor(private readonly agentActionService: AgentActionService) {}

 
}
