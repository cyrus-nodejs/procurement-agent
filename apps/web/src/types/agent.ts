export interface AgentAction {
  _id: string;

  action: string;

  toolName: string;

  reasoning: string;

  successful: boolean;

  createdAt: string;
}