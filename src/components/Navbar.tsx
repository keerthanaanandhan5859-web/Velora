import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scissors, Menu, X, User, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState('');
  const { isAuthenticated, logout } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/services?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    ...(isAuthenticated ? [
      { label: 'My Bookings', path: '/my-bookings' },
      { label: 'Profile', path: '/profile' },
    ] : []),
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/85 backdrop-blur-[10px] border-b border-black/5 h-[72px] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex justify-between items-center h-full">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-[#EC4899] rounded-full"></div>
            <span className="text-2xl font-extrabold text-[#7C3AED]">
              GlowUp
            </span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center space-x-6">
            <form onSubmit={handleSearch} className="relative hidden lg:block mr-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-1.5 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent w-40 xl:w-56 transition-all duration-300 focus:w-56"
              />
            </form>
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className="text-[#64748B] hover:text-[#7C3AED] font-semibold text-sm transition-colors">
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <button onClick={handleLogout} className="text-[#1F2937] hover:text-[#7C3AED] font-bold text-sm transition-colors">
                Logout
              </button>
            ) : (
              <Link to="/login" className="text-[#1F2937] hover:text-[#7C3AED] font-bold text-sm transition-colors">
                Login
              </Link>
            )}
            <Link to="/booking" className="bg-[#7C3AED] hover:opacity-90 text-white px-5 py-2.5 rounded-[14px] font-semibold text-sm transition-all shadow-[0_10px_25px_-5px_rgba(124,58,237,0.4)]">
              Book Now
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-violet-600 p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-violet-100"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              <form onSubmit={handleSearch} className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search services or stylists..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent"
                />
              </form>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-violet-600 hover:bg-violet-50 rounded-lg"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                {isAuthenticated ? (
                  <button
                    onClick={handleLogout}
                    className="block w-full text-center text-slate-800 border border-slate-200 px-6 py-3 rounded-xl font-medium"
                  >
                    Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center text-slate-800 border border-slate-200 px-6 py-3 rounded-xl font-medium"
                  >
                    Login
                  </Link>
                )}
                <Link
                  to="/booking"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-violet-600 text-white px-6 py-3 rounded-xl font-medium"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
