import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Ticket, CreditCard, Info, MapPin } from '@phosphor-icons/react';
import { seatAPI, bookingAPI } from '../../services/api';
import SeatMapModal from '../../components/user/SeatMapModal';
import { motion } from 'motion/react';

export default function BookingPage() {
  const { showtimeId } = useParams();
  const navigate = useNavigate();
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  const SEAT_PRICE = 100000;
  const totalPrice = selectedSeats.length * SEAT_PRICE; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = localStorage.getItem('user');
        if (!user) {
          navigate('/login');
          return;
        }

        const seatsRes = await seatAPI.getSeatMap(showtimeId);
        const seatsData = Array.isArray(seatsRes.data) ? seatsRes.data : [];
        setSeats(seatsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [showtimeId, navigate]);

  const handleSeatToggle = (seatId) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((id) => id !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const handleConfirmBooking = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const bookingData = {
        userId: user.id,
        showtimeId: showtimeId,
        seatIds: selectedSeats,
        totalPrice: totalPrice,
      };

      await bookingAPI.createBooking(bookingData);
      alert('Đặt vé thành công!');
      navigate('/');
    } catch (error) {
      console.error('Error booking seats:', error);
      alert('Lỗi khi đặt vé');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  if (loading) {
    return (
      <div className="bg-surface min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-6 group"
            >
              <ArrowLeft size={20} weight="bold" className="group-hover:-translate-x-1 transition-transform" />
              QUAY LẠI
            </motion.button>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              Chọn <span className="text-white/40">Vị Trí Ghế</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-6 bg-surface-elevated/50 border border-white/5 rounded-2xl p-4 px-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand/20 flex items-center justify-center text-brand">
                <Ticket size={24} weight="fill" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Suất Chiếu</p>
                <p className="text-white font-bold text-sm">20:30 • 12.06.2024</p>
              </div>
            </div>
            <div className="w-px h-10 bg-white/5" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40">
                <MapPin size={24} weight="bold" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Rạp</p>
                <p className="text-white font-bold text-sm">RAP 01</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Seat Map */}
          <div className="lg:col-span-8">
            <SeatMapModal
              seats={seats}
              selectedSeats={selectedSeats}
              onSeatToggle={handleSeatToggle}
            />
          </div>

          {/* Checkout Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] p-8 lg:p-10 shadow-2xl">
              <h2 className="text-xl font-display font-bold text-white mb-8 flex items-center gap-3">
                <CreditCard size={24} weight="bold" className="text-brand" />
                Tổng Quan Đặt Vé
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">Ghế đã chọn</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSeats.length > 0 ? (
                        selectedSeats.map(id => (
                          <span key={id} className="text-white font-mono font-bold text-lg">{id}</span>
                        ))
                      ) : (
                        <span className="text-white/20 font-medium italic">Chưa chọn ghế</span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">Số lượng</p>
                    <p className="text-white font-bold">{selectedSeats.length}</p>
                  </div>
                </div>

                <div className="w-full h-px bg-white/5" />

                <div className="flex justify-between items-center">
                  <p className="text-white/40 text-sm font-medium">Giá mỗi vé</p>
                  <p className="text-white font-mono font-bold">{formatPrice(SEAT_PRICE)}</p>
                </div>

                <div className="w-full h-px bg-white/5" />

                <div className="flex justify-between items-center">
                  <p className="text-white text-lg font-bold">Tổng cộng</p>
                  <p className="text-brand font-mono font-bold text-2xl">{formatPrice(totalPrice)}</p>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={handleConfirmBooking}
                  disabled={selectedSeats.length === 0}
                  className={`w-full py-5 rounded-2xl font-bold transition-all shadow-xl flex items-center justify-center gap-3 active:scale-95 ${
                    selectedSeats.length > 0
                      ? 'bg-brand text-white shadow-brand/20 hover:bg-brand-dark'
                      : 'bg-white/5 text-white/10 border border-white/5 cursor-not-allowed shadow-none'
                  }`}
                >
                  <Ticket size={24} weight="fill" />
                  XÁC NHẬN ĐẶT VÉ
                </button>
                
                <div className="flex items-center gap-2 justify-center text-[10px] font-bold text-white/20 uppercase tracking-[0.1em]">
                  <Info size={14} weight="bold" />
                  Vé không thể hoàn trả sau khi thanh toán
                </div>
              </div>
            </div>

            {/* Movie Preview Card */}
            <div className="mt-8 p-6 rounded-[2.5rem] border border-white/5 bg-white/5 flex items-center gap-6">
              <div className="w-20 h-28 rounded-2xl overflow-hidden shrink-0">
                <img src="/src/assets/img/Deadpool & Wolverine.jpg" className="w-full h-full object-cover" alt="Movie" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">Phim đang đặt</p>
                <h3 className="text-white font-bold line-clamp-2 leading-tight">Deadpool & Wolverine</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
