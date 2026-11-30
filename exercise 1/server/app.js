import express from 'express';
import mongoose from 'mongoose';
import { createReelRouter } from './routes/reels.js';

export function createApp({ Reel } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));
  app.get('/api/health', (_req, res) => {
    const ready = mongoose.connection.readyState === 1;
    res.status(ready ? 200 : 503).json({ status: ready ? 'ready' : 'unavailable' });
  });
  app.use('/api/v2/reels', createReelRouter(Reel));
  app.use('/api', (_req, res) => res.status(404).json({ error: 'API route not found' }));
  app.use((error, _req, res, _next) => {
    res.status(error.status || 500).json({ error: error.status && error.status < 500 ? error.message : 'Internal server error' });
  });
  return app;
}
