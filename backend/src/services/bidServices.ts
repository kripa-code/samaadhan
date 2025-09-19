import type { IBid } from '../models/bid';
import type { IIssue } from '../models/issue';
const Bid = require('../models/bid');
const Issue = require('../models/issue');

async function calculateBidScore(amount: number, timelineDays: number, experience: number): Promise<{ price: number; timeline: number; experience: number; total: number; }> {
  // Sample scoring logic
  const priceScore = Math.max(0, 10 - amount / 1000);
  const timelineScore = Math.max(0, 10 - timelineDays);
  const experienceScore = Math.min(10, experience);
  const total = priceScore * 0.4 + timelineScore * 0.3 + experienceScore * 0.3;
  return { price: priceScore, timeline: timelineScore, experience: experienceScore, total };
}

async function rankBids(issueId: string) {
  const bids = await Bid.find({ issue: issueId, status: 'pending' }).sort({ 'score.total': -1 });
  // Could add rank field here if desired
  return bids;
}

async function acceptBid(bidId: string, adminId: string): Promise<void> {
  const bid = await Bid.findById(bidId);
  if (!bid) throw new Error('Bid not found');
  const issue = await Issue.findById(bid.issue);
  if (!issue) throw new Error('Issue not found');

  bid.status = 'accepted';
  await bid.save();
  issue.assignedContractor = bid.contractor;
  issue.status = 'assigned';
  await issue.save();

  // Reject other bids for this issue
  await Bid.updateMany(
    { issue: issue._id, _id: { $ne: bidId }, status: 'pending' },
    { $set: { status: 'rejected' } }
  );
}

module.exports = {
  calculateBidScore,
  rankBids,
  acceptBid
};
