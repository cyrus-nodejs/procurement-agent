'use client';

import {ChatWindow} from './chat-window';
import { PromptSuggestions } from './prompt-suggestions';

export default function AgentPage() {
  return (
    <div className="w-full max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          AI Procurement Copilot
        </h1>

        <p className="text-muted-foreground">
          Review inventory, generate procurement plans,
          assess risk, and analyze suppliers.
        </p>
      </div>

      <PromptSuggestions
        onSelect={(prompt) =>
          console.log(prompt)
        }
      />

      <ChatWindow />
    </div>
  );
}