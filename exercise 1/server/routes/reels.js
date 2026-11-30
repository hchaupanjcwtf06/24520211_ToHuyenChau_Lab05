import { Router } from 'express';
import mongoose from 'mongoose';
import { EvidenceReel } from '../models/EvidenceReel.js';

export function createReelRouter(Reel = EvidenceReel) {
  const router = Router();
  router.param('id', (req, res, next, id) => {
    if (!mongoose.isObjectIdOrHexString(id)) return res.status(400).json({ error: 'Invalid reel ID' });
    next();
  });
  router.get('/', async (_req, res) => {
    res.json(await Reel.find().sort({ position: 1, _id: 1 }).lean());
  });
  router.get('/:id', async (req, res) => {
    const reel = await Reel.findById(req.params.id).lean();
    if (!reel) return res.status(404).json({ error: 'Reel not found' });
    res.json(reel);
  });
  router.patch('/:id/endorse', async (req, res) => {
    if (req.body && Object.keys(req.body).length) return res.status(400).json({ error: 'Endorsement accepts no editable fields' });
    const updated = await Reel.findByIdAndUpdate(req.params.id,
      { $inc: { endorsements: 1 } }, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Reel not found' });
    res.json(updated);
  });
  return router;
}
