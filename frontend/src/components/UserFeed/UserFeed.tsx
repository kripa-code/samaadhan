import { useEffect, useState } from 'react';
import PostForm from './PostForm';
import PostCard from './PostCard';
import { getPosts, createPost } from '../../api';
import { useAuth } from '../../contexts/AuthContext';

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

const UserFeed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getPosts();
      setPosts(response.data);
    } catch (err: any) {
      setError('Failed to fetch posts. Please try again.');
      console.error('Error fetching posts:', err);
      // Fallback to mock data for demo purposes
      setPosts([
        {
          _id: '1',
          title: 'Pothole on Main Street',
          description: 'Large pothole causing damage to vehicles. Needs immediate attention.',
          location: 'Main Street, Downtown',
          status: 'open',
          images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'],
          createdAt: new Date().toISOString(),
          reportedBy: 'citizen1'
        },
        {
          _id: '2',
          title: 'Broken Streetlight',
          description: 'Streetlight has been out for weeks, making the area unsafe at night.',
          location: 'Oak Avenue & 5th Street',
          status: 'in-progress',
          images: ['https://images.unsplash.com/photo-1573152958734-1922c188fba3?w=400'],
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          reportedBy: 'citizen2'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleNewPost = async (newPost: { caption: string; description: string; location: string; status: 'open' | 'in-progress' | 'resolved'; images: string[]; }) => {
    if (!user) {
      setError('Please log in to create a post');
      return;
    }

    try {
      const postData = {
        caption: newPost.caption,
        description: newPost.description,
        location: newPost.location,
        images: newPost.images
      };
      
      const response = await createPost(postData);
      setPosts([response.data, ...posts]);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create post');
      console.error('Error creating post:', err);
    }
  };

  return (
    <div className="user-feed">
      <div className="container">
        <div className="feed-header fade-in-up">
          <h1 className="feed-title">Report Civic Issues</h1>
          <p className="feed-subtitle">Help make your community better by reporting local issues</p>
        </div>
        
        <PostForm onSubmit={handleNewPost} />
        
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
          </div>
        ) : posts.length > 0 ? (
          posts.map(post => <PostCard key={post._id} post={post} />)
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p className="empty-state-text">No issues reported yet</p>
            <p className="empty-state-subtext">Be the first to report a civic issue in your area</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserFeed;
