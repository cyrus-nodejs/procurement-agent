import express from 'express';

import { agentRouter }
from './routes/agent.route.js';

const app = express();

app.use(express.json());

app.use('/', agentRouter);

app.listen(4000);