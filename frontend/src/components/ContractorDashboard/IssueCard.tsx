import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Issue, Comment } from '../../types';

interface IssueCardProps {
  issue: Issue;
  onLike?: (issueId: string) => void;
  onComment?: (issueId: string, comment: string) => void;
  onShare?: (issueId: string) => void;
  onBid?: (issueId: string) => void;
}

const IssueCard: React.FC<IssueCardProps> = ({ 
  issue, 
  onLike, 
  onComment, 
  onShare, 
  onBid 
}) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(issue.likes.includes(user?.id || ''));

  const handleLike = () => {
    if (onLike) {
      onLike(issue._id);
      setIsLiked(!isLiked);
    }
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && onComment) {
      onComment(issue._id, newComment.trim());
      setNewComment('');
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare(issue._id);
    }
    navigator.clipboard.writeText(`${window.location.origin}/issue/${issue._id}`);
    alert('Issue link copied to clipboard!');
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
      case 'resolved': return 'status-resolved';
      default: return 'status-open';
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

  return (
    <div className="issue-card">
      <div className="issue-header">
        <div className="issue-priority">
          <span className={`priority-badge ${getPriorityClass(issue.priority)}`}>
            {issue.priority.toUpperCase()}
          </span>
        </div>
        <div className="issue-meta">
          <span className="issue-reporter">Reported by: {issue.reportedBy}</span>
          <span className="issue-time">{formatDate(issue.createdAt)}</span>
        </div>
      </div>

      <h3 className="issue-title">{issue.title}</h3>
      <p className="issue-description">{issue.description}</p>
      
      <div className="issue-details">
        <div className="issue-location">📍 {issue.location}</div>
        <div className="issue-status-container">
          <span className={`issue-status ${getStatusClass(issue.status)}`}>
            {issue.status.replace('-', ' ').toUpperCase()}
          </span>
          {issue.budget && (
            <span className="issue-budget">💰 Budget: {issue.budget}</span>
          )}
        </div>
      </div>

      {issue.images && issue.images.length > 0 && (
        <div className="issue-images">
          {issue.images.map((image, index) => (
            <img 
              key={index} 
              src={image} 
              alt={`Issue ${index + 1}`} 
              className="issue-image"
            />
          ))}
        </div>
      )}

      <div className="issue-actions">
        <button 
          className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          aria-label={isLiked ? 'Unlike issue' : 'Like issue'}
        >
          <span className="action-icon">{isLiked ? '❤️' : '🤍'}</span>
          <span className="action-text">
            {issue.likes.length} {issue.likes.length === 1 ? 'Like' : 'Likes'}
          </span>
        </button>
        
        <button 
          className="action-btn comment-btn"
          onClick={() => setShowComments(!showComments)}
          aria-label="View comments"
        >
          <span className="action-icon">💬</span>
          <span className="action-text">
            {issue.comments.length} {issue.comments.length === 1 ? 'Comment' : 'Comments'}
          </span>
        </button>
        
        <button 
          className="action-btn share-btn"
          onClick={handleShare}
          aria-label="Share issue"
        >
          <span className="action-icon">📤</span>
          <span className="action-text">
            {issue.shares} {issue.shares === 1 ? 'Share' : 'Shares'}
          </span>
        </button>

        {onBid && issue.status === 'open' && (
          <button 
            className="action-btn bid-btn"
            onClick={() => onBid(issue._id)}
            aria-label="Submit bid"
          >
            <span className="action-icon">💰</span>
            <span className="action-text">Bid</span>
          </button>
        )}
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleComment} className="comment-form">
            <div className="comment-input-container">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="comment-input"
              />
              <button 
                type="submit" 
                className="comment-submit"
                disabled={!newComment.trim()}
              >
                Post
              </button>
            </div>
          </form>
          
          <div className="comments-list">
            {issue.comments.map((comment) => (
              <div key={comment._id} className="comment-item">
                <div className="comment-avatar">
                  {comment.author.charAt(0).toUpperCase()}
                </div>
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">{comment.author}</span>
                    <span className="comment-time">
                      {formatDate(comment.createdAt)}
                    </span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                </div>
              </div>
            ))}
            
            {issue.comments.length === 0 && (
              <p className="no-comments">No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default IssueCard;
