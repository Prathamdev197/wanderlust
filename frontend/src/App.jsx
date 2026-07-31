import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import ListingDetailPage from './pages/ListingDetailPage';
import CreateListingPage from './pages/CreateListingPage';
import EditListingPage from './pages/EditListingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import NotFoundPage from './pages/NotFoundPage';

// Protected Route Component with Smart Return-To Location State & Flash Toast Notification
const ProtectedRoute = ({ children, showToast }) => {
  const { isLoggedIn, loading } = useAuth();
  const location = useLocation();

  if (loading) return null;
  if (!isLoggedIn) {
    if (showToast) showToast("Please log in to access this page!", "error");
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
};

function AppContent() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: '', type: 'success' });
    }, 3500);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Center Floating Flash Toast */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

      <Navbar onSearch={(query) => setSearchKeyword(query)} showToast={showToast} />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage searchKeyword={searchKeyword} showToast={showToast} />} />
          <Route path="/listings" element={<HomePage searchKeyword={searchKeyword} showToast={showToast} />} />
          <Route path="/listings/:id" element={<ListingDetailPage showToast={showToast} />} />
          <Route path="/listings/new" element={
            <ProtectedRoute showToast={showToast}>
              <CreateListingPage showToast={showToast} />
            </ProtectedRoute>
          } />
          <Route path="/listings/:id/edit" element={
            <ProtectedRoute showToast={showToast}>
              <EditListingPage showToast={showToast} />
            </ProtectedRoute>
          } />
          <Route path="/login" element={<LoginPage showToast={showToast} />} />
          <Route path="/signup" element={<SignupPage showToast={showToast} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}
