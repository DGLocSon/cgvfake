import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Ticket, ArrowRight } from '@phosphor-icons/react';
import { motion } from 'motion/react';

export default function BookingSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingData = location.state?.bookingData;

  useEffect(() => {
    if (!bookingData) {
      navigate('/');
    }
  }, [bookingData, navigate]);

  if (!bookingData) return null;

  return (
    <div className="bg-surface min-h-screen flex items-center justify-center py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="bg-surface-elevated/50 border border-white/5 rounded-[3rem] p-10 text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="mx-auto mb-8 w-24 h-24 bg-brand/20 rounded-full flex items-center justify-center"
          >
            <CheckCircle size={64} weight="fill" className="text-brand" />
          </motion.div>
          
          <h1 className="text-3xl font-display font-bold text-white mb-4">Đặt Vé Thành Công!</h1>
          <p className="text-white/40 mb-8">Cảm ơn bạn đã đặt vé. Chúc bạn có trải nghiệm xem phim tuyệt vời!</p>

          <div className="bg-white/5 rounded-2xl p-6 mb-8 text-left space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-sm">Phim</span>
              <span className="text-white font-medium">{bookingData.movie?.title}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-sm">Ngày</span>
              <span className="text-white font-medium">{bookingData.date}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-sm">Giờ</span>
              <span className="text-white font-medium">{bookingData.time}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-sm">Ghế</span>
              <span className="text-white font-mono font-medium">{bookingData.selectedSeats.map(seatId => {
                const seat = bookingData.seats.find(s => s.id === seatId);
                return seat?.seat_number || seatId;
              }).join(', ')}</span>
            </div>
            <div className="h-px bg-white/5 my-2" />
            <div className="flex justify-between items-center">
              <span className="text-white font-bold">Tổng cộng</span>
              <span className="text-brand font-mono font-bold text-xl">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(bookingData.totalPrice)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/')}
            className="w-full py-4 rounded-2xl bg-brand text-white font-bold transition-all hover:bg-brand-dark active:scale-95 flex items-center justify-center gap-2"
          >
            Về Trang Chủ
            <ArrowRight size={20} weight="bold" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
