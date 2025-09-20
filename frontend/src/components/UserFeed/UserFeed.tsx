import { useEffect, useState } from 'react';
import PostForm from './PostForm';
import PostCard from './PostCard';
import { getPosts, createPost } from '../../api';
import { useAuth } from '../../contexts/AuthContext';
import { Post } from '../../types';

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
          reportedBy: 'citizen1',
          likes: ['user1', 'user2', 'user3'],
          comments: [
            {
              _id: 'c1',
              text: 'This is a serious issue! Thanks for reporting.',
              author: 'LocalResident',
              createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
            },
            {
              _id: 'c2',
              text: 'I drive by here daily. This needs immediate attention.',
              author: 'Commuter123',
              createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
            }
          ],
          shares: 5
        },
        {
          _id: '2',
          title: 'Broken Streetlight',
          description: 'Streetlight has been out for weeks, making the area unsafe at night.',
          location: 'Oak Avenue & 5th Street',
          status: 'in-progress',
          images: ['https://images.unsplash.com/photo-1573152958734-1922c188fba3?w=400'],
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          reportedBy: 'citizen2',
          likes: ['user1', 'user4'],
          comments: [
            {
              _id: 'c3',
              text: 'Great that this is being worked on!',
              author: 'NeighborWatch',
              createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
            }
          ],
          shares: 2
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

  const handleLike = (postId: string) => {
    if (!user) return;
    
    setPosts(posts.map(post => {
      if (post._id === postId) {
        const isLiked = post.likes.includes(user.id || '');
        return {
          ...post,
          likes: isLiked 
            ? post.likes.filter(id => id !== user.id)
            : [...post.likes, user.id || '']
        };
      }
      return post;
    }));
  };

  const handleComment = (postId: string, commentText: string) => {
    if (!user) return;

    const newComment = {
      _id: `c${Date.now()}`,
      text: commentText,
      author: user.fullName || user.email || 'Anonymous',
      createdAt: new Date().toISOString()
    };

    setPosts(posts.map(post => {
      if (post._id === postId) {
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));
  };

  const handleShare = (postId: string) => {
    setPosts(posts.map(post => {
      if (post._id === postId) {
        return {
          ...post,
          shares: post.shares + 1
        };
      }
      return post;
    }));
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
          <div className="feed-content">
            {posts.map(post => (
              <PostCard 
                key={post._id} 
                post={post}
                onLike={handleLike}
                onComment={handleComment}
                onShare={handleShare}
              />
            ))}
          </div>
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
