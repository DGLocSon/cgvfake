import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Envelope, Phone, SignOut, Ticket, PencilSimple, Clock, CalendarBlank, MapPin, ArrowRight } from '@phosphor-icons/react';
import { motion } from 'motion/react';
import { bookingAPI } from '../../services/api';

export default function AccountPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  });
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const fetchBookings = async () => {
      try {
        const res = await bookingAPI.getMyBookings();
        setBookings(res.data.data || []);
      } catch (e) {
        console.error('Failed to load bookings', e);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${day}.${month}.${year}`;
  };

  if (!user) {
    return null;
  }

  return (
    <div className="bg-surface min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-brand font-bold tracking-widest uppercase text-xs mb-3 block">Hồ sơ cá nhân</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              Tài Khoản <span className="text-white/40">Của Tôi</span>
            </h1>
          </div>
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-brand hover:border-brand hover:text-white text-white/60 transition-all font-bold group active:scale-95"
          >
            <SignOut size={20} weight="bold" />
            ĐĂNG XUẤT
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sidebar Profile */}
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] p-10 text-center shadow-2xl"
            >
              <div className="relative inline-block mb-8">
                <div className="w-32 h-32 bg-brand/20 rounded-[2.5rem] flex items-center justify-center border-2 border-brand/30 shadow-lg shadow-brand/10">
                  <User size={64} weight="duotone" className="text-brand" />
                </div>
                <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-white text-surface rounded-xl flex items-center justify-center shadow-xl hover:bg-brand hover:text-white transition-colors">
                  <PencilSimple size={20} weight="bold" />
                </button>
              </div>
              
              <h2 className="text-2xl font-display font-bold text-white mb-2">{user.name || user.username}</h2>
              <p className="text-brand text-xs font-bold uppercase tracking-[0.2em] mb-8">Thành Viên Kim Cương</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
                  <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">Điểm thưởng</p>
                  <p className="text-white font-mono font-bold text-lg">2,450</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-left">
                  <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">Tổng chi tiêu</p>
                  <p className="text-white font-mono font-bold text-lg">1.2M</p>
                </div>
              </div>

              <button className="w-full py-4 rounded-2xl bg-white text-surface font-bold text-sm tracking-widest uppercase hover:bg-brand hover:text-white transition-all active:scale-95 shadow-xl">
                CẬP NHẬT HỒ SƠ
              </button>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            {/* Personal Info Bento */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-8 bg-brand rounded-full" />
                <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">Thông Tin Cá Nhân</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: User, label: 'Họ và tên', value: user.name || user.username },
                  { icon: Envelope, label: 'Địa chỉ Email', value: user.email },
                  { icon: Phone, label: 'Số điện thoại', value: user.phone || 'Chưa cập nhật' },
                  { icon: CalendarBlank, label: 'Ngày tham gia', value: '12.01.2024' },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-[2rem] bg-surface-elevated/50 border border-white/5 flex items-center gap-6"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-brand">
                      <item.icon size={24} weight="duotone" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-white font-medium">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Booking History */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-8 bg-brand rounded-full" />
                  <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">Lịch Sử Đặt Vé</h2>
                </div>
                <Link to="/movies" className="text-xs font-bold text-brand hover:text-brand-dark transition-colors uppercase tracking-widest">
                  ĐẶT VÉ MỚI
                </Link>
              </div>

              {loading ? (
                <div className="p-20 text-center">
                  <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-white/20 font-bold uppercase tracking-[0.2em] text-xs">Đang tải dữ liệu...</p>
                </div>
              ) : bookings.length === 0 ? (
                <div className="p-20 text-center rounded-[2rem] border border-dashed border-white/10">
                  <Ticket size={48} weight="duotone" className="mx-auto text-white/20 mb-4" />
                  <p className="text-white/40 font-medium">Bạn chưa có đặt vé nào!</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {bookings.map((booking, i) => (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + (i * 0.1) }}
                      className="group p-8 rounded-[2.5rem] bg-surface-elevated/50 border border-white/5 hover:border-white/10 transition-all flex flex-col md:flex-row gap-8 items-center"
                    >
                      <div className="w-full md:w-32 aspect-[3/4] rounded-2xl overflow-hidden shrink-0 shadow-2xl">
                        {booking.movie?.thumbnail ? (
                          <img src={`http://localhost:3000/${booking.movie.thumbnail}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={booking.movie.title} />
                        ) : (
                          <div className="w-full h-full bg-white/10 flex items-center justify-center">
                            <Ticket size={40} weight="duotone" className="text-white/20" />
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-grow space-y-4 text-center md:text-left">
                        <div>
                          <h3 className="text-xl font-display font-bold text-white mb-1">{booking.movie?.title || 'Phim'}</h3>
                          <p className="text-xs font-bold text-brand uppercase tracking-widest">{booking.status}</p>
                        </div>
                        
                        <div className="flex flex-wrap justify-center md:justify-start gap-6 text-white/40 text-xs font-bold uppercase tracking-wider">
                          <div className="flex items-center gap-2">
                            <CalendarBlank size={16} weight="bold" className="text-white/20" />
                            {formatDate(booking.date)}
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={16} weight="bold" className="text-white/20" />
                            {booking.time}
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin size={16} weight="bold" className="text-white/20" />
                            {booking.room}
                          </div>
                          <div className="flex items-center gap-2">
                            <Ticket size={16} weight="bold" className="text-white/20" />
                            {booking.seats}
                          </div>
                        </div>
                      </div>

                      <div className="shrink-0 text-center md:text-right">
                        <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">Tổng tiền</p>
                        <p className="text-white font-mono font-bold text-2xl mb-4">{formatPrice(booking.price)}</p>
                        <button className="flex items-center gap-2 text-brand hover:text-brand-dark transition-colors text-xs font-bold uppercase tracking-widest group ml-auto">
                          CHI TIẾT VÉ
                          <ArrowRight size={16} weight="bold" className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
