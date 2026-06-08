import { PartialType } from '@nestjs/mapped-types';
import { CreateAgentActionDto } from './create-agent-action.dto';

export class UpdateAgentActionDto extends PartialType(CreateAgentActionDto) {}
