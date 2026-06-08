import { Module } from '@nestjs/common';
import { AgentActionService } from './agent-action.service';
import { AgentActionController } from './agent-action.controller';

@Module({
  controllers: [AgentActionController],
  providers: [AgentActionService],
  exports:[AgentActionService]
})
export class AgentActionModule {}
