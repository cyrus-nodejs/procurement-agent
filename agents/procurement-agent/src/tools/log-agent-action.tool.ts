import { mcpClient } from './mcp.client.js';
import { FunctionTool } from '@google/adk';
import { z } from 'zod';

const LogAgentActionSchema = z.object({
  action: z.string(),
  toolName: z.string(),
  reasoning: z.string(),
  executionTimeMs: z.number(),
  successful: z.boolean(),
});

export const logAgentActionTool = new FunctionTool({
  name: 'log_agent_action',
  description: 'Record AI decisions, reasoning and tool executions for audit purposes.',

  execute: async (input: string) => {
    let parsed: unknown;

    try {
      parsed = JSON.parse(input);
    } catch (err) {
      throw new Error(`Invalid JSON input to logAgentActionTool`);
    }

    const payload = LogAgentActionSchema.parse(parsed);

    return await mcpClient.callTool('log_agent_action', payload);
  },
});