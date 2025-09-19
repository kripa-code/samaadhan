import { useEffect, useState } from 'react';
import { getOpenIssues, submitBid } from '../../api';
import { useAuth } from '../../contexts/AuthContext';

interface Issue {
  _id: string;
  title: string;
  description: string;
  location: string;
  status: 'open' | 'bidding' | 'assigned' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  budget?: string;
  createdAt: string;
  reportedBy: string;
}

interface BidFormData {
  amount: number;
  description: string;
  estimatedTime: string;
}

const ContractorDashboard: React.FC = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showBidForm, setShowBidForm] = useState<string | null>(null);
  const [bidForm, setBidForm] = useState<BidFormData>({
    amount: 0,
    description: '',
    estimatedTime: ''
  });
  const { user } = useAuth();

  useEffect(() => {
    fetchIssues();
  }, []);

  const fetchIssues = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getOpenIssues();
      setIssues(response.data);
    } catch (err: any) {
      setError('Failed to fetch issues. Please try again.');
      console.error('Error fetching issues:', err);
      // Fallback to mock data for demo purposes
      setIssues([
        {
          _id: '1',
          title: 'Road Repair - Main Street',
          description: 'Multiple potholes need urgent repair on Main Street between 1st and 5th Avenue.',
          location: 'Main Street, Downtown',
          status: 'open',
          priority: 'high',
          budget: '$5,000 - $8,000',
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          reportedBy: 'citizen1'
        },
        {
          _id: '2',
          title: 'Park Cleaning & Maintenance',
          description: 'Central Park needs cleaning, trash removal, and basic maintenance work.',
          location: 'Central Park',
          status: 'open',
          priority: 'medium',
          budget: '$2,000 - $3,500',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          reportedBy: 'citizen2'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitBid = async (issueId: string) => {
    if (!user) {
      setError('Please log in to submit a bid');
      return;
    }

    try {
      await submitBid({
        issueId,
        amount: bidForm.amount,
        description: bidForm.description,
        estimatedTime: bidForm.estimatedTime
      });
      
      setShowBidForm(null);
      setBidForm({ amount: 0, description: '', estimatedTime: '' });
      setError('');
      // Refresh issues to show updated status
      fetchIssues();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit bid');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  const getPriorityClass = (priority: string) => {
    switch (priority) {
      case 'high': return 'priority-high';
      case 'medium': return 'priority-medium';
      case 'low': return 'priority-low';
      default: return 'priority-medium';
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'open': return 'status-open';
      case 'bidding': return 'status-bidding';
      case 'assigned': return 'status-assigned';
      default: return 'status-open';
    }
  };

  return (
    <div className="contractor-dashboard">
      <div className="container">
        <div className="feed-header fade-in-up">
          <h1 className="feed-title">Available Projects</h1>
          <p className="feed-subtitle">Find and bid on civic improvement projects near you</p>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : issues.length > 0 ? (
          <div className="issues-grid">
            {issues.map(issue => (
              <div key={issue._id} className="issue-card card fade-in-up">
                <div className="issue-header">
                  <h3 className="issue-title">{issue.title}</h3>
                  <div className="issue-badges">
                    <span className={`priority-badge ${getPriorityClass(issue.priority)}`}>
                      {issue.priority.toUpperCase()}
                    </span>
                    <span className={`status-badge ${getStatusClass(issue.status)}`}>
                      {issue.status.toUpperCase()}
                    </span>
                  </div>
                </div>

                <p className="issue-description">{issue.description}</p>
                
                <div className="issue-meta">
                  <div className="meta-item">
                    <span className="meta-icon">📍</span>
                    <span>{issue.location}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">💰</span>
                    <span>{issue.budget || 'Budget TBD'}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">📅</span>
                    <span>Posted {formatDate(issue.createdAt)}</span>
                  </div>
                </div>

                {error && <div className="error-message">{error}</div>}

                {showBidForm === issue._id ? (
                  <div className="bid-form">
                    <h4>Submit Your Bid</h4>
                    <div className="form-group">
                      <input
                        type="number"
                        placeholder="Bid Amount ($)"
                        value={bidForm.amount || ''}
                        onChange={(e) => setBidForm({...bidForm, amount: Number(e.target.value)})}
                      />
                    </div>
                    <div className="form-group">
                      <textarea
                        placeholder="Describe your approach..."
                        value={bidForm.description}
                        onChange={(e) => setBidForm({...bidForm, description: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        placeholder="Estimated completion time"
                        value={bidForm.estimatedTime}
                        onChange={(e) => setBidForm({...bidForm, estimatedTime: e.target.value})}
                      />
                    </div>
                    <div className="form-actions">
                      <button 
                        className="btn btn-primary"
                        onClick={() => handleSubmitBid(issue._id)}
                      >
                        Submit Bid
                      </button>
                      <button 
                        className="btn btn-secondary"
                        onClick={() => setShowBidForm(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="issue-actions">
                    {issue.status === 'open' && (
                      <button 
                        className="btn btn-primary"
                        onClick={() => setShowBidForm(issue._id)}
                      >
                        💼 Submit Bid
                      </button>
                    )}
                    {issue.status === 'bidding' && (
                      <button className="btn btn-secondary">
                        👀 View Bids
                      </button>
                    )}
                    <button className="btn btn-secondary">
                      ℹ️ More Details
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🏗️</div>
            <p className="empty-state-text">No projects available</p>
            <p className="empty-state-subtext">Check back later for new civic improvement projects</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContractorDashboard;
