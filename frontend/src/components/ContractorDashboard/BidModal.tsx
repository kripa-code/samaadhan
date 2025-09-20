import { useState } from 'react';

interface BidFormData {
  amount: number;
  description: string;
  estimatedTime: string;
}

interface BidModalProps {
  isOpen: boolean;
  issueTitle: string;
  onClose: () => void;
  onSubmit: (bidData: BidFormData) => void;
}

const BidModal: React.FC<BidModalProps> = ({ isOpen, issueTitle, onClose, onSubmit }) => {
  const [bidForm, setBidForm] = useState<BidFormData>({
    amount: 0,
    description: '',
    estimatedTime: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bidForm.amount > 0 && bidForm.description.trim() && bidForm.estimatedTime.trim()) {
      onSubmit(bidForm);
      setBidForm({ amount: 0, description: '', estimatedTime: '' });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Submit Bid for: {issueTitle}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        
        <form onSubmit={handleSubmit} className="bid-form">
          <div className="form-group">
            <label htmlFor="amount">Bid Amount ($)</label>
            <input
              id="amount"
              type="number"
              min="1"
              placeholder="Enter your bid amount"
              value={bidForm.amount || ''}
              onChange={(e) => setBidForm({...bidForm, amount: Number(e.target.value)})}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Approach & Methodology</label>
            <textarea
              id="description"
              placeholder="Describe your approach to solving this issue..."
              value={bidForm.description}
              onChange={(e) => setBidForm({...bidForm, description: e.target.value})}
              rows={4}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="estimatedTime">Estimated Completion Time</label>
            <input
              id="estimatedTime"
              type="text"
              placeholder="e.g., 2 weeks, 1 month"
              value={bidForm.estimatedTime}
              onChange={(e) => setBidForm({...bidForm, estimatedTime: e.target.value})}
              required
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              Submit Bid
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BidModal;
