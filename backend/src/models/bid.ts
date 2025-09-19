import mongoose = require('mongoose');

export type BidStatus = 'pending' | 'accepted' | 'rejected' | 'withdrawn';

export interface IBid extends mongoose.Document {
  issue: mongoose.Types.ObjectId;
  contractor: mongoose.Types.ObjectId;
  amount: number;
  status: BidStatus;
  timestamp: Date;
  score?: {
    price: number;
    timeline: number;
    experience: number;
    total: number;
  };
}

const bidSchema = new mongoose.Schema<IBid>({
  issue: { type: mongoose.Schema.Types.ObjectId, ref: 'Issue', required: true },
  contractor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'accepted', 'rejected', 'withdrawn'], default: 'pending' },
  timestamp: { type: Date, default: Date.now },
  score: {
    price: Number,
    timeline: Number,
    experience: Number,
    total: Number,
  },
});

bidSchema.index({ issue: 1, contractor: 1 }, { unique: true });

module.exports = mongoose.model<IBid>('Bid', bidSchema);
