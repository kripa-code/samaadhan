import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Location {
  lat: number;
  lng: number;
  address: string;
}

interface Post {
  _id: string;
  title: string;
  description: string;
  location: Location;
  createdAt: string;
  updatedAt: string;
}

const PostFeed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState({
    title: '',
    description: '',
    location: {
      lat: 0,
      lng: 0,
      address: ''
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/posts');
      setPosts(response.data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await axios.post('http://localhost:3001/api/posts', newPost);
      setNewPost({
        title: '',
        description: '',
        location: { lat: 0, lng: 0, address: '' }
      });
      fetchPosts(); // Refresh the posts
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Error creating post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="post-feed">
      <div className="post-form-container">
        <h2>Create New Post</h2>
        <form onSubmit={handleSubmit} className="post-form">
          <div className="form-group">
            <label htmlFor="title">Title:</label>
            <input
              type="text"
              id="title"
              value={newPost.title}
              onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              value={newPost.description}
              onChange={(e) => setNewPost({ ...newPost, description: e.target.value })}
              required
              rows={4}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="address">Address:</label>
            <input
              type="text"
              id="address"
              value={newPost.location.address}
              onChange={(e) => setNewPost({ 
                ...newPost, 
                location: { ...newPost.location, address: e.target.value }
              })}
              required
            />
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="latitude">Latitude:</label>
              <input
                type="number"
                id="latitude"
                step="any"
                value={newPost.location.lat}
                onChange={(e) => setNewPost({ 
                  ...newPost, 
                  location: { ...newPost.location, lat: parseFloat(e.target.value) || 0 }
                })}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="longitude">Longitude:</label>
              <input
                type="number"
                id="longitude"
                step="any"
                value={newPost.location.lng}
                onChange={(e) => setNewPost({ 
                  ...newPost, 
                  location: { ...newPost.location, lng: parseFloat(e.target.value) || 0 }
                })}
                required
              />
            </div>
          </div>
          
          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? 'Creating...' : 'Create Post'}
          </button>
        </form>
      </div>

      <div className="posts-container">
        <h2>Recent Posts</h2>
        {posts.length === 0 ? (
          <p>No posts available. Create the first one!</p>
        ) : (
          <div className="posts-grid">
            {posts.map((post) => (
              <div key={post._id} className="post-card">
                <h3>{post.title}</h3>
                <p className="post-description">{post.description}</p>
                <div className="post-location">
                  <strong>Location:</strong> {post.location.address}
                  <br />
                  <small>
                    Coordinates: {post.location.lat.toFixed(4)}, {post.location.lng.toFixed(4)}
                  </small>
                </div>
                <div className="post-meta">
                  <small>Created: {new Date(post.createdAt).toLocaleDateString()}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostFeed;
