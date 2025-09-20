import { BrowserRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import UserFeed from './components/UserFeed/UserFeed';
import ContractorDashboard from './components/ContractorDashboard/ContractorDashboard';
import PostFeed from './components/PostFeed/PostFeed';
import Login from './components/Login/Login';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import './styles/global.css';
import './styles/components.css';
import './components/PostFeed/PostFeed.css';

const Navigation = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const isAuthPage = location.pathname === '/login';
  
  if (isAuthPage) return null;
  
  return (
    <nav className="nav-header">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo">Samaadhan</Link>
          <ul className="nav-links">
            <li><Link to="/user">User Feed</Link></li>
            <li><Link to="/posts">Posts</Link></li>
            <li><Link to="/contractor">Contractor Dashboard</Link></li>
            {user ? (
              <>
                <li>Welcome, {user.fullName}</li>
                <li><button onClick={logout} className="logout-btn">Logout</button></li>
              </>
            ) : (
              <li><Link to="/login">Login</Link></li>
            )}
            <li>
              <button 
                onClick={toggleTheme} 
                className="theme-toggle-btn"
                aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? '☀️' : '🌙'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }
  
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/" element={<Navigate to="/user" replace />} />
        <Route path="/login" element={user ? <Navigate to="/user" /> : <Login />} />
        <Route path="/user/*" element={user ? <UserFeed /> : <Navigate to="/login" />} />
        <Route path="/posts/*" element={user ? <PostFeed /> : <Navigate to="/login" />} />
        <Route path="/contractor/*" element={user ? <ContractorDashboard /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
