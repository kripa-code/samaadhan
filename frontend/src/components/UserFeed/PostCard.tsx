import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Post, Comment } from '../../types';

interface PostCardProps {
  post: Post;
  onLike?: (postId: string) => void;
  onComment?: (postId: string, comment: string) => void;
  onShare?: (postId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onLike, onComment, onShare }) => {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isLiked, setIsLiked] = useState(post.likes.includes(user?.id || ''));

  const handleLike = () => {
    if (onLike) {
      onLike(post._id);
      setIsLiked(!isLiked);
    }
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() && onComment) {
      onComment(post._id, newComment.trim());
      setNewComment('');
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare(post._id);
    }
    // Copy link to clipboard
    navigator.clipboard.writeText(`${window.location.origin}/post/${post._id}`);
    alert('Post link copied to clipboard!');
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'open': return 'status-open';
      case 'in-progress': return 'status-in-progress';
      case 'resolved': return 'status-resolved';
      default: return 'status-open';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return 'Open';
      case 'in-progress': return 'In Progress';
      case 'resolved': return 'Resolved';
      default: return 'Open';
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
    <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: '20px', marginBottom: '2rem' }}>
      <div className="post-avatar">
        {post.reportedBy.charAt(0).toUpperCase()}
      </div>
      <div className="post-card">
        <div className="post-header">
          <div className="post-user-info">
            <h4>{post.reportedBy}</h4>
            <span className="post-time">{formatDate(post.createdAt)}</span>
          </div>
          <span className={`post-status ${getStatusClass(post.status)}`}>
            {getStatusText(post.status)}
          </span>
        </div>

      <div className="post-content">
        <div className="post-text-content">
          <h3 className="post-caption">{post.title}</h3>
          <p className="post-description">{post.description}</p>
          <div className="post-meta">
            <span className="post-location">📍 {post.location}</span>
          </div>
        </div>
        
        {post.images && post.images.length > 0 && (
          <div className="post-image-content">
            <div className="post-images">
              {post.images.map((image, index) => (
                <img 
                  key={index} 
                  src={image} 
                  alt={`Issue ${index + 1}`} 
                  className="post-image"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="post-actions">
        <button 
          className={`action-btn like-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
          aria-label={isLiked ? 'Unlike post' : 'Like post'}
        >
          <span className="action-icon"></span>
          <span className="action-text">
            {post.likes.length} {post.likes.length === 1 ? 'Like' : 'Likes'}
          </span>
        </button>
        
        <button 
          className="action-btn comment-btn"
          onClick={() => setShowComments(!showComments)}
          aria-label="View comments"
        >
          <span className="action-icon"></span>
          <span className="action-text">
            {post.comments.length} {post.comments.length === 1 ? 'Comment' : 'Comments'}
          </span>
        </button>
        
        <button 
          className="action-btn share-btn"
          onClick={handleShare}
          aria-label="Share post"
        >
          <span className="action-icon"></span>
          <span className="action-text">
            {post.shares} {post.shares === 1 ? 'Share' : 'Shares'}
          </span>
        </button>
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
            {post.comments.map((comment) => (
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
            
            {post.comments.length === 0 && (
              <p className="no-comments">No comments yet. Be the first to comment!</p>
            )}
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default PostCard;
