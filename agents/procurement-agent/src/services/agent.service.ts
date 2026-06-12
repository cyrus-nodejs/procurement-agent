import { Runner, InMemorySessionService } from '@google/adk';
import { procurementAgent } from '../agent.js';

export class AgentService {
  private sessionService: InMemorySessionService;
  private agentRunner: Runner;

  constructor() {
    // 1. Initialize transient in-memory chat session tracking
    this.sessionService = new InMemorySessionService();
    
    // 2. Wrap the procurement agent template inside the execution runner
    this.agentRunner = new Runner({
      agent: procurementAgent,
      sessionService: this.sessionService,
      appName: 'procurement-service',
    });
  }

  async chat(message: string, sessionId = 'global-procurement-session') {
    try {
      // 3. Execute prompt stream by satisfying ADK's message contract parameters
      const eventStream = await this.agentRunner.runAsync({
        userId: 'system-user',
        sessionId: sessionId,
        newMessage: {
          role: 'user',
          parts: [{ text: message }],
        },
      });

      let accumulatedResponse = '';

      // 4. Iterate over streaming event chunks emitted by Gemini to build final string
      for await (const event of eventStream) {
        if (event.content?.parts?.[0]?.text) {
          accumulatedResponse += event.content.parts[0].text;
        }
      }

      return {
        success: true,
        response: accumulatedResponse.trim(),
      };
    } catch (error) {
      console.error('ADK Agent Service Error:', error);

      return {
        success: false,
        message: 'Agent execution failed',
      };
    }
  }
}

export const agentService = new AgentService();
