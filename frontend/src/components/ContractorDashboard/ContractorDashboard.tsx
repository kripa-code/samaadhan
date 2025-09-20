import { useEffect, useState } from 'react';
import { getOpenIssues, submitBid } from '../../api';
import { useAuth } from '../../contexts/AuthContext';
import { Issue } from '../../types';
import IssueCard from './IssueCard';
import BidModal from './BidModal';

interface BidFormData {
  amount: number;
  description: string;
  estimatedTime: string;
}

const ContractorDashboard: React.FC = () => {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showBidModal, setShowBidModal] = useState<string | null>(null);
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
          reportedBy: 'citizen1',
          likes: ['contractor1', 'contractor2'],
          comments: [
            {
              _id: 'ic1',
              text: 'This looks like a significant infrastructure issue. Quick action needed.',
              author: 'InfraExpert',
              createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
            }
          ],
          shares: 3
        },
        {
          _id: '2',
          title: 'Park Cleaning & Maintenance',
          description: 'Central Park needs cleaning, trash removal, and basic maintenance work.',
          location: 'Central Park',
          status: 'bidding',
          priority: 'medium',
          budget: '$2,000 - $3,500',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          reportedBy: 'citizen2',
          likes: ['contractor1'],
          comments: [
            {
              _id: 'ic2',
              text: 'I can handle this maintenance work efficiently.',
              author: 'ParkMaintCo',
              createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString()
            },
            {
              _id: 'ic3',
              text: 'Happy to see this being addressed!',
              author: 'LocalResident',
              createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
            }
          ],
          shares: 1
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitBid = async (issueId: string, bidData: { amount: number; description: string; estimatedTime: string }) => {
    if (!user) {
      setError('Please log in to submit a bid');
      return;
    }

    try {
      await submitBid({
        issueId,
        amount: bidData.amount,
        description: bidData.description,
        estimatedTime: bidData.estimatedTime
      });
      
      setShowBidModal(null);
      setError('');
      // Refresh issues to show updated status
      fetchIssues();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit bid');
    }
  };

  const handleLike = (issueId: string) => {
    if (!user) return;
    
    setIssues(issues.map(issue => {
      if (issue._id === issueId) {
        const isLiked = issue.likes.includes(user.id || '');
        return {
          ...issue,
          likes: isLiked 
            ? issue.likes.filter((id: string) => id !== user.id)
            : [...issue.likes, user.id || '']
        };
      }
      return issue;
    }));
  };

  const handleComment = (issueId: string, commentText: string) => {
    if (!user) return;

    const newComment = {
      _id: `ic${Date.now()}`,
      text: commentText,
      author: user.fullName || user.email || 'Anonymous',
      createdAt: new Date().toISOString()
    };

    setIssues(issues.map(issue => {
      if (issue._id === issueId) {
        return {
          ...issue,
          comments: [...issue.comments, newComment]
        };
      }
      return issue;
    }));
  };

  const handleShare = (issueId: string) => {
    setIssues(issues.map(issue => {
      if (issue._id === issueId) {
        return {
          ...issue,
          shares: issue.shares + 1
        };
      }
      return issue;
    }));
  };

  const handleBid = (issueId: string) => {
    setShowBidModal(issueId);
  };

  return (
    <div className="contractor-dashboard">
      <div className="container">
        <div className="dashboard-header fade-in-up">
          <h1 className="dashboard-title">Contractor Dashboard</h1>
          <p className="dashboard-subtitle">Browse and bid on civic improvement projects</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading-container">
            <div className="loading">Loading projects...</div>
          </div>
        ) : issues.length > 0 ? (
          <div className="issues-grid">
            {issues.map(issue => (
              <IssueCard
                key={issue._id}
                issue={issue}
                onLike={handleLike}
                onComment={handleComment}
                onShare={handleShare}
                onBid={handleBid}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">🏗️</div>
            <p className="empty-state-text">No projects available</p>
            <p className="empty-state-subtext">Check back later for new civic improvement projects</p>
          </div>
        )}

        {showBidModal && (
          <BidModal
            isOpen={true}
            issueTitle={issues.find(issue => issue._id === showBidModal)?.title || ''}
            onClose={() => setShowBidModal(null)}
            onSubmit={(bidData) => handleSubmitBid(showBidModal, bidData)}
          />
        )}
      </div>
    </div>
  );
};

export default ContractorDashboard;
