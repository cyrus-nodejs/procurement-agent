

import { Router } from 'express';
import { chatWithAgent } from '../services/agent.service.js';

const router = Router();

router.post('/chat', async (req, res) => {
  const result = await chatWithAgent(
    req.body.message,
  );

  res.json(result);
});

export { router as agentRouter };