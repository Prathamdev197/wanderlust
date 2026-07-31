import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Compass, Search, PlusCircle, User, LogOut, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ConfirmModal from './ConfirmModal';

export default function Navbar({ onSearch, showToast }) {
  const { user, isLoggedIn, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  const handleAddListingClick = (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      if (showToast) showToast("Please log in to add your listing!", "error");
      navigate('/login', { state: { from: '/listings/new' } });
    } else {
      navigate('/listings/new');
    }
  };

  const handleLogoutConfirm = () => {
    logout();
    setShowLogoutModal(false);
    setUserMenuOpen(false);
    if (showToast) showToast("Logged out successfully!", "success");
    navigate('/listings');
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">
            
            {/* Logo & Brand Name - Icon on Mobile, Full Brand on PC */}
            <Link to="/" className="flex items-center gap-2 text-rose-600 hover:text-rose-700 transition shrink-0">
              <Compass className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2.2]" />
              <span className="hidden sm:inline font-extrabold text-xl tracking-tight text-slate-900">
                wanderlust
              </span>
            </Link>

            {/* Search Bar - Responsive */}
            <form onSubmit={handleSearchSubmit} className="flex items-center bg-slate-100 border border-slate-200 rounded-full px-3 py-1.5 shadow-inner focus-within:ring-2 focus-within:ring-rose-500 focus-within:bg-white transition-all w-full max-w-[200px] sm:max-w-xs md:max-w-md">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-xs sm:text-sm w-full text-slate-800 placeholder-slate-400"
              />
              <button type="submit" className="bg-rose-500 hover:bg-rose-600 text-white p-1 rounded-full transition ml-1 cursor-pointer shrink-0">
                <Search className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Navigation & User Menu */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                onClick={handleAddListingClick}
                title="Add New Listing"
                className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-rose-600 px-2 sm:px-3 py-2 rounded-full hover:bg-rose-50 transition cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-rose-500 shrink-0" />
                <span className="hidden md:inline">Wanderlust your home</span>
              </button>

              {/* User Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 border border-slate-300 rounded-full p-1.5 sm:px-3 sm:py-1.5 hover:shadow-md transition bg-white cursor-pointer"
                >
                  <User className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
                  {isLoggedIn && (
                    <span className="text-xs font-bold text-slate-800 hidden sm:inline max-w-[80px] truncate">
                      {user?.username}
                    </span>
                  )}
                </button>

                {/* Dropdown Menu */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    {isLoggedIn ? (
                      <>
                        <div className="px-4 py-2 border-b border-slate-100">
                          <p className="text-xs text-slate-400">Signed in as</p>
                          <p className="text-sm font-bold text-slate-800 truncate">{user?.username}</p>
                        </div>
                        <Link
                          to="/listings/new"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition font-medium"
                        >
                          <PlusCircle className="w-4 h-4 text-rose-500" />
                          <span>Add New Listing</span>
                        </Link>
                        <button
                          onClick={() => {
                            setUserMenuOpen(false);
                            setShowLogoutModal(true);
                          }}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition text-left font-medium cursor-pointer"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Logout</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          state={{ from: location.pathname }}
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-semibold"
                        >
                          <LogIn className="w-4 h-4 text-rose-500" />
                          <span>Log in</span>
                        </Link>
                        <Link
                          to="/signup"
                          onClick={() => setUserMenuOpen(false)}
                          className="flex items-center gap-2 px-4 py-2 text-rose-600 font-bold hover:bg-rose-50"
                        >
                          <UserPlus className="w-4 h-4 text-rose-500" />
                          <span>Sign up</span>
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>
      </nav>

      {/* Logout Confirmation Modal */}
      <ConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogoutConfirm}
        title="Log out of Wanderlust?"
        message="Are you sure you want to log out of your account?"
        confirmText="Log Out"
        isDanger={false}
      />
    </>
  );
}
