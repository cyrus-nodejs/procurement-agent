import express, { Request, Response } from "express";
import dotenv from "dotenv";
import { z } from "zod";
import { Runner, InMemorySessionService } from "@google/adk"; 
import { procurementAgent } from "./agent.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const sessionService = new InMemorySessionService();
const agentRunner = new Runner({
  agent: procurementAgent,
  sessionService: sessionService,
  appName: "procurement-intelligence"
});

const QuerySchema = z.object({
  prompt: z.string().min(1, "A business instruction prompt is required"),
  sessionId: z.string().optional(),
  userId: z.string().optional(), // Optional tracking property
});

app.post("/api/procurement/run", async (req: Request, res: Response): Promise<void> => {
  try {
    const validation = QuerySchema.safeParse(req.body);
    if (!validation.success) {
      res.status(400).json({ error: validation.error.format() });
      return;
    }

    const { prompt, sessionId, userId } = validation.data;
    
    const activeSessionId = sessionId || "default-session";
    const activeUserId = userId || "system-default-user";

    // ✅ FIX: Structuring the exact parameters required by ADK's runAsync
    const eventStream = await agentRunner.runAsync({
      userId: activeUserId,
      sessionId: activeSessionId,
      newMessage: {
        role: "user",
        parts: [{ text: prompt }]
      }
    });

    let finalTextResponse = "";

    // Iterate through stream segments to catch the final generated answer
    for await (const event of eventStream) {
      // Check for content within event parts
      if (event.content?.parts?.[0]?.text) {
        finalTextResponse += event.content.parts[0].text;
      }
    }

    res.json({
      success: true,
      sessionId: activeSessionId,
      userId: activeUserId,
      data: finalTextResponse.trim(),
    });
  } catch (error) {
    console.error("Procurement Agent Routing Error:", error);
    res.status(500).json({
      success: false,
      error: "An error occurred inside the procurement intelligence routine.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`🧠 Intelligence Server active on port ${PORT}`);
});
