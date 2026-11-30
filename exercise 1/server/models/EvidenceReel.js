import mongoose from 'mongoose';

export const evidenceReelSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  player: { type: String, required: true, enum: ['Himass', 'TanVuu'] },
  videoUrl: { type: String, required: true, validate: { validator: value => /^\/media\/[a-z0-9-]+\.mp4$/.test(value), message: 'Use a local /media/*.mp4 asset' } },
  map: { type: String, required: true, enum: ['Erangel', 'Miramar', 'Taego'] },
  fps: { type: Number, required: true, default: 60, min: 1 },
  verticalRecoilDeg: { type: Number, required: true, min: 0 },
  syncOffsetMs: { type: Number, required: true, default: 0 },
  endorsements: { type: Number, default: 0, min: 0 },
  position: { type: Number, required: true, min: 0 },
}, { timestamps: true, strict: 'throw' });
evidenceReelSchema.index({ createdAt: -1, endorsements: -1 });
evidenceReelSchema.index({ position: 1, _id: 1 });

export const EvidenceReel = mongoose.models.EvidenceReel || mongoose.model('EvidenceReel', evidenceReelSchema);
