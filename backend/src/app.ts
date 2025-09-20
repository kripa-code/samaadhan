const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const issueRoutes = require('./routes/issueRoutes');
const bidRoutes = require('./routes/bidRoutes');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection with error handling
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/civic_backend').then(() => {
  console.log('Connected to MongoDB');
}).catch((err: any) => {
  console.log('MongoDB connection error:', err.message);
  console.log('Server will continue without database connection for testing');
});

// Health check endpoint
app.get('/health', (req: any, res: any) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    mongodb: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

app.use('/api/issues', issueRoutes);
app.use('/api/bids', bidRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);

module.exports = app;
