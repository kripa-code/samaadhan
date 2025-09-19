const express = require('express');
const router = express.Router();
import type { Request, Response } from 'express';
const Bid = require('../models/bid');
const { authenticateJwt } = require('../middleware/auth');
const authorizeRoles = require('../middleware/roles');
const { calculateBidScore, acceptBid } = require('../services/bidServices');

router.post('/', authenticateJwt, authorizeRoles('contractor'), async (req: Request, res: Response) => {
  try {
    // Validate input
    if (!req.body.issue || !req.body.amount || !req.body.timelineDays || !req.body.experience) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const score = await calculateBidScore(req.body.amount, req.body.timelineDays, req.body.experience);

    const existingBid = await Bid.findOne({ issue: req.body.issue, contractor: req.user?.id });
    if (existingBid) return res.status(400).json({ message: 'Bid already submitted for this issue' });

    const bid = new Bid({
      issue: req.body.issue,
      contractor: req.user?.id,
      amount: req.body.amount,
      status: 'pending',
      timestamp: new Date(),
      score,
    });

    await bid.save();

    res.status(201).json(bid);
  } catch (err) {
    if (err instanceof Error) {
      res.status(400).json({ message: err.message });
    } else {
      res.status(400).json({ message: 'An unknown error occurred' });
    }
  }
});

router.get('/issue/:issueId', authenticateJwt, async (req: Request, res: Response) => {
  const bids = await Bid.find({ issue: req.params.issueId });
  res.json(bids);
});

router.post('/:bidId/accept', authenticateJwt, authorizeRoles('admin'), async (req: Request, res: Response) => {
  try {
    await acceptBid(req.params.bidId, req.user!.id);
    res.json({ message: 'Bid accepted and contractor assigned' });
  } catch (err) {
    if (err instanceof Error) {
      res.status(400).json({ message: err.message });
    } else {
      res.status(400).json({ message: 'An unknown error occurred' });
    }
  }
});

router.put('/:bidId/withdraw', authenticateJwt, authorizeRoles('contractor'), async (req: Request, res: Response) => {
  const bid = await Bid.findById(req.params.bidId);
  if (!bid) return res.status(404).json({ message: 'Bid not found' });
  if (bid.contractor.toString() !== req.user?.id) return res.status(403).json({ message: 'Not authorized' });

  bid.status = 'withdrawn';
  await bid.save();
  res.json({ message: 'Bid withdrawn successfully' });
});

module.exports = router;
