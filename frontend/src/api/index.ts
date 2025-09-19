import axios from "axios";

// Define interfaces for type safety
interface CreatePostData {
  caption: string;
  description: string;
  location: string;
  images?: string[];
}

interface BidData {
  issueId: string;
  amount: number;
  description: string;
  estimatedTime: string;
}

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  email: string;
  password: string;
  fullName: string;
  userType: 'citizen' | 'contractor';
}

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Add authentication token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Issues API
export const getPosts = () => api.get("/issues");

export const createPost = (data: CreatePostData) => api.post("/issues", data);

export const getOpenIssues = () => api.get("/issues?status=bidding");

// Bids API
export const submitBid = (data: BidData) => api.post("/bids", data);

// Auth API
export const login = (data: LoginData) => api.post("/auth/login", data);

export const register = (data: RegisterData) => api.post("/auth/register", data);

export const getCurrentUser = () => api.get("/auth/me");
