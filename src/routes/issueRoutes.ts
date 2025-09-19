const express = require('express');
const router = express.Router();
import type { Request, Response } from 'express';
const Issue = require('../models/issue');
const { authenticateJwt } = require('../middleware/auth');
const authorizeRoles = require('../middleware/roles');

router.post('/', authenticateJwt, authorizeRoles('citizen'), async (req: Request, res: Response) => {
  try {
    const issue = new Issue({ ...req.body, reportedBy: req.user?.id });
    await issue.save();
    res.status(201).json(issue);
  } catch (err) {
    if (err instanceof Error) {
      res.status(400).json({ message: err.message });
    } else {
      res.status(400).json({ message: 'An unknown error occurred' });
    }
  }
});

router.get('/', authenticateJwt, async (req: Request, res: Response) => {
  const issues = await Issue.find();
  res.json(issues);
});

router.patch('/:id', authenticateJwt, authorizeRoles('admin'), async (req: Request, res: Response) => {
  const issue = await Issue.findById(req.params.id);
  if (!issue) return res.status(404).json({ message: 'Issue not found' });

  Object.assign(issue, req.body);
  await issue.save();
  res.json(issue);
});

module.exports = router;
