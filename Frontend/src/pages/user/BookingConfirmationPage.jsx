import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CreditCard, CheckCircle } from '@phosphor-icons/react';
import {bookingAPI } from '../../services/api';
import { motion } from 'motion/react';

export default function BookingConfirmationPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state?.bookingData;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!bookingData) {
    navigate(-1);
    return null;
  }

  const handleConfirmBooking = async () => {
    try {
      setLoading(true);
      setError('');
      
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) {
        navigate('/login');
        return;
      }

      await bookingAPI.createBooking({
        showtimeId: bookingData.showtimeId,
        seatIds: bookingData.selectedSeats,
        totalPrice: bookingData.totalPrice,
        services: []
      });

      navigate('/booking-success', { state: { bookingData } });
    } catch (err) {
      console.error('Error booking seats:', err);
      setError(err.response?.data?.message || 'Lỗi khi đặt vé, vui lòng thử lại');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const getSeatNumbers = () => {
    return bookingData.selectedSeats.map(seatId => {
      const seat = bookingData.seats.find(s => s.id === seatId);
      return seat?.seat_number || seatId;
    }).join(', ');
  };

  return (
    <div className="bg-surface min-h-screen py-20">
      <div className="container mx-auto px-6 max-w-2xl">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft size={20} weight="bold" />
          Quay lại chọn ghế
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-surface-elevated/50 border border-white/5 rounded-[3rem] p-10"
        >
          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-brand/20 rounded-2xl flex items-center justify-center">
              <CheckCircle size={24} weight="fill" className="text-brand" />
            </div>
            <h1 className="text-3xl font-display font-bold text-white">Xác Nhận Đặt Vé</h1>
          </div>

          {error && (
            <div className="bg-brand/10 border border-brand/20 rounded-2xl p-4 mb-8 text-brand text-sm">
              {error}
            </div>
          )}

          {/* Booking Details */}
          <div className="space-y-6 mb-10">
            {/* Movie Info */}
            {bookingData.movie && (
              <div className="flex gap-4 items-start p-4 bg-white/5 rounded-2xl">
                {bookingData.movie.thumbnail && (
                  <img
                    src={`http://localhost:3000/${bookingData.movie.thumbnail}`}
                    alt={bookingData.movie.title}
                    className="w-20 h-28 rounded-xl object-cover"
                  />
                )}
                <div>
                  <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Phim</p>
                  <h3 className="text-white font-bold text-lg">{bookingData.movie.title}</h3>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Ngày</p>
                <p className="text-white font-medium">{bookingData.date}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Giờ</p>
                <p className="text-white font-medium">{bookingData.time}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Rạp</p>
                <p className="text-white font-medium">{bookingData.showtime?.roomName || "RAP 01"}</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Ghế</p>
                <p className="text-white font-mono font-medium">{getSeatNumbers()}</p>
              </div>
            </div>

            <div className="h-px bg-white/5" />

            {/* Price Summary */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-white/40 text-sm">Giá vé x {bookingData.selectedSeats.length}</p>
                <p className="text-white font-medium">{formatPrice(bookingData.totalPrice)}</p>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-white/5">
                <p className="text-white font-bold text-lg">Tổng cộng</p>
                <p className="text-brand font-mono font-bold text-2xl">{formatPrice(bookingData.totalPrice)}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={handleConfirmBooking}
              disabled={loading}
              className={`w-full py-5 rounded-2xl font-bold transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95 ${
                loading ? 'bg-white/5 text-white/20 cursor-not-allowed' : 'bg-brand text-white hover:bg-brand-dark'
              }`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <CreditCard size={24} weight="fill" />
                  Xác Nhận và Đặt Vé
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
