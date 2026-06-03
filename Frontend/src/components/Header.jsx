import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LogOut, User } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <header className="bg-gradient-to-r from-red-700 to-red-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-3xl font-bold flex items-center gap-2">
            <div className="w-10 h-10 bg-white text-red-700 rounded-full flex items-center justify-center font-bold">
              CGV
            </div>
            <span className="hidden sm:inline">CGV Cinema</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <Link to="/" className="hover:text-red-200 transition">
              Trang Chủ
            </Link>
            <Link to="/movies" className="hover:text-red-200 transition">
              Phim
            </Link>
            <Link to="/movies" className="hover:text-red-200 transition">
              Lịch Chiếu
            </Link>
            <Link to="/movies" className="hover:text-red-200 transition">
              Rạp
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/account" className="flex items-center gap-2 hover:text-red-200 transition">
                  <User size={20} />
                  {user.name}
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded hover:bg-red-800 transition"
                >
                  <LogOut size={20} />
                  Đăng Xuất
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 border border-white rounded hover:bg-red-600 transition"
                >
                  Đăng Nhập
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-white text-red-700 rounded hover:bg-red-100 transition"
                >
                  Đăng Ký
                </Link>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden mt-4 flex flex-col gap-4 pb-4">
            <Link to="/" className="hover:text-red-200 transition">
              Trang Chủ
            </Link>
            <Link to="/movies" className="hover:text-red-200 transition">
              Phim
            </Link>
            <Link to="/movies" className="hover:text-red-200 transition">
              Lịch Chiếu
            </Link>
            {user ? (
              <>
                <Link to="/account" className="flex items-center gap-2 hover:text-red-200 transition">
                  <User size={20} />
                  Tài Khoản
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 bg-red-600 px-4 py-2 rounded hover:bg-red-800 transition"
                >
                  <LogOut size={20} />
                  Đăng Xuất
                </button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="px-4 py-2 border border-white rounded hover:bg-red-600 transition">
                  Đăng Nhập
                </Link>
                <Link to="/register" className="px-4 py-2 bg-white text-red-700 rounded hover:bg-red-100 transition">
                  Đăng Ký
                </Link>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
