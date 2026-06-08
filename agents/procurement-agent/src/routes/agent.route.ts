

import { Router } from 'express';
import { reviewOperations } from '../services/review-operations.js';

const router = Router();

router.post('/review', async (req, res) => {
  const result = await reviewOperations(
    req.body.prompt,
  );

  res.json(result);
});

export { router as agentRouter };