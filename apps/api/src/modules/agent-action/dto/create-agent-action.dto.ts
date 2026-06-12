export class CreateAgentActionDto {
  action!: string;

  toolName!: string;

  reasoning!: string;

  payload!: Record<string, any>;

  executionTimeMs!: number;

  successful!: boolean;
}