import { Request, Response } from 'express';
import Post, { IPost } from '../models/Post';

// Create a new post
export const createPost = async (req: Request, res: Response) => {
  try {
    const { title, description, location } = req.body;
    
    const newPost: IPost = new Post({
      title,
      description,
      location
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(400).json({ 
      message: 'Error creating post', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};

// Get all posts
export const getAllPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching posts', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};

// Get a single post by ID
export const getPostById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ 
      message: 'Error fetching post', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};

// Update a post
export const updatePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { title, description, location } = req.body;
    
    const updatedPost = await Post.findByIdAndUpdate(
      id,
      { title, description, location },
      { new: true, runValidators: true }
    );
    
    if (!updatedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(400).json({ 
      message: 'Error updating post', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};

// Delete a post
export const deletePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deletedPost = await Post.findByIdAndDelete(id);
    
    if (!deletedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }
    
    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ 
      message: 'Error deleting post', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
};
