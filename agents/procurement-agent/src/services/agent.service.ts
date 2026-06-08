

import { Router } from 'express';
import { reviewOperations } from '../services/review-operations.js';

const router = Router();

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    const result =
      await reviewOperations(message);

    res.json({
      success: true,
      message:
        'Operations review completed',
      data: result,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message:
        'Failed to review operations',
    });
  }
});

export { router as agentRouter };