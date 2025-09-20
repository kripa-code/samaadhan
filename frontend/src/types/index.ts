// Shared types for posts with social features
export interface Comment {
  _id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface Post {
  _id: string;
  title: string;
  description: string;
  location: string;
  status: 'open' | 'in-progress' | 'resolved';
  images?: string[];
  createdAt: string;
  reportedBy: string;
  likes: string[]; // Array of user IDs who liked the post
  comments: Comment[];
  shares: number;
}

export interface Issue {
  _id: string;
  title: string;
  description: string;
  location: string;
  status: 'open' | 'bidding' | 'assigned' | 'in-progress' | 'resolved';
  priority: 'low' | 'medium' | 'high';
  budget?: string;
  images?: string[];
  createdAt: string;
  reportedBy: string;
  likes: string[]; // Array of user IDs who liked the issue
  comments: Comment[];
  shares: number;
}
