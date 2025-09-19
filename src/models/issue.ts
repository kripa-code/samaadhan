import mongoose = require('mongoose');

export type IssueStatus =
  | 'reported'
  | 'bidding'
  | 'assigned'
  | 'in_progress'
  | 'completed'
  | 'verified'
  | 'closed';

export interface IIssue extends mongoose.Document {
  title: string;
  description: string;
  category: string;
  location: string;
  status: IssueStatus;
  reportedBy: mongoose.Types.ObjectId;
  assignedContractor?: mongoose.Types.ObjectId;
  createdAt: Date;
}

const issueSchema = new mongoose.Schema<IIssue>({
  title: { type: String, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  status: {
    type: String,
    enum: ['reported', 'bidding', 'assigned', 'in_progress', 'completed', 'verified', 'closed'],
    default: 'reported',
  },
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  assignedContractor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model<IIssue>('Issue', issueSchema);
