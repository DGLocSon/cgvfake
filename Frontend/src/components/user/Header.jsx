import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, List, X, SignOut, Ticket } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const token = localStorage.getItem('token');
      const userData = localStorage.getItem('user');
      if (token && userData) return JSON.parse(userData);
    } catch {
      localStorage.removeItem('user');
    }
    return null;
  });
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const navLinks = [
    { name: 'Trang Chủ', path: '/' },
    { name: 'Phim', path: '/movies' },
    { name: 'Lịch Chiếu', path: '/movies' },
    { name: 'Rạp', path: '/movies' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="absolute inset-0 bg-surface/80 backdrop-blur-xl border-b border-white/10" />
      
      <div className="container mx-auto px-6 h-20 relative flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform duration-300">
            <Ticket size={24} weight="fill" className="text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            CGV CINEMA
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-brand ${
                location.pathname === link.path ? 'text-brand' : 'text-white/70'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* User Actions */}
        <div className="hidden md:flex items-center gap-6">
          {user ? (
            <div className="flex items-center gap-6">
              <Link 
                to="/account" 
                className="flex items-center gap-2 text-sm font-medium hover:text-brand transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <User size={18} weight="bold" />
                </div>
                {user.name}
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 hover:text-brand transition-colors"
                title="Đăng xuất"
              >
                <SignOut size={22} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link
                to="/login"
                className="text-sm font-medium hover:text-brand transition-colors"
              >
                Đăng Nhập
              </Link>
              <Link
                to="/register"
                className="px-5 py-2.5 bg-brand text-white text-sm font-bold rounded-full hover:bg-brand-dark transition-all shadow-lg shadow-brand/20 active:scale-95"
              >
                Đăng Ký
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <List size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-20 left-0 right-0 bg-surface border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium hover:text-brand transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-6 border-t border-white/10 flex flex-col gap-4">
              {user ? (
                <>
                  <Link to="/account" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                    <User size={20} /> {user.name}
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-3 text-brand">
                    <SignOut size={20} /> Đăng Xuất
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)} className="text-center py-3 rounded-xl border border-white/10">
                    Đăng Nhập
                  </Link>
                  <Link to="/register" onClick={() => setIsOpen(false)} className="text-center py-3 rounded-xl bg-brand font-bold">
                    Đăng Ký
                  </Link>
                </>
              )}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}