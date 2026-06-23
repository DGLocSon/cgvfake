import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/user/Header';
import Footer from './components/user/Footer';
import Homepage from './pages/user/Homepage';
import MoviesPage from './pages/user/MoviesPage';
import MovieDetailPage from './pages/user/MovieDetailPage';
import BookingPage from './pages/user/BookingPage';
import BookingConfirmationPage from './pages/user/BookingConfirmationPage';
import BookingSuccessPage from './pages/user/BookingSuccessPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/user/AccountPage';

// Admin Pages
import AdminLayout from './components/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import MovieManagement from './pages/admin/MovieManagement';
import ShowtimeManagement from './pages/admin/ShowtimeManagement';
import UserManagement from './pages/admin/UserManagement';

import './App.css';

function AppContent() {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminPath && <Header />}
      <main className={`flex-grow ${!isAdminPath ? 'pt-20' : ''}`}>
        <Routes>
          {/* User Routes */}
          <Route path="/" element={<Homepage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/movie/:id" element={<MovieDetailPage />} />
          <Route path="/booking/:showtimeId" element={<BookingPage />} />
          <Route path="/booking-confirmation" element={<BookingConfirmationPage />} />
          <Route path="/booking-success" element={<BookingSuccessPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/account" element={<AccountPage />} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="movies" element={<MovieManagement />} />
            <Route path="showtimes" element={<ShowtimeManagement />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="bookings" element={<div className="p-10 text-white">Booking Management (Coming Soon)</div>} />
            <Route path="rooms" element={<div className="p-10 text-white">Room Management (Coming Soon)</div>} />
          </Route>
        </Routes>
      </main>
      {!isAdminPath && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
