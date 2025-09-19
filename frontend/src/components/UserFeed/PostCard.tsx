interface Post {
  _id: string;
  title: string;
  description: string;
  location: string;
  status: 'open' | 'in-progress' | 'resolved';
  images?: string[];
  createdAt: string;
  reportedBy: string;
}

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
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
    <div className="post-card">
      <div className="post-header">
        <div className="post-avatar">
          {post.reportedBy.charAt(0).toUpperCase()}
        </div>
        <div className="post-user-info">
          <h4>{post.reportedBy}</h4>
          <span className="post-time">{formatDate(post.createdAt)}</span>
        </div>
      </div>

      <h3 className="post-caption">{post.title}</h3>
      <p className="post-description">{post.description}</p>
      
      <div className="post-meta">
        <span className="post-location">📍 {post.location}</span>
        <span className={`post-status ${getStatusClass(post.status)}`}>
          {getStatusText(post.status)}
        </span>
      </div>

      {post.images && post.images.length > 0 && (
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
      )}

      <div className="post-actions">
        <button className="action-btn">
          👍 Support ({Math.floor(Math.random() * 20) + 1})
        </button>
        <button className="action-btn">
          💬 Comment
        </button>
        <button className="action-btn">
          📤 Share
        </button>
      </div>
    </div>
  );
};

export default PostCard;
