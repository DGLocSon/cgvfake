import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Calendar, SpeakerHigh, Play, Star, ArrowLeft, Info } from '@phosphor-icons/react';
import { movieAPI, showtimeAPI } from '../../services/api';
import { motion, AnimatePresence } from 'motion/react';


export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [showtimes, setShowtimes] = useState({});
  const [availableDates, setAvailableDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const fetchMovieAndShowtimes = async () => {
      try {
        const movieRes = await movieAPI.getMovieById(id);
        setMovie(movieRes.data);

        const showtimesRes = await showtimeAPI.getShowtimesByMovie(id);
        const showtimesData = showtimesRes.data.data || {};
        setShowtimes(showtimesData);
        const dates = Object.keys(showtimesData);
        setAvailableDates(dates);
        if (dates.length > 0) {
          setSelectedDate(dates[0]);
        }
      } catch (error) {
        console.error('Error fetching movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieAndShowtimes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const filteredShowtimes = showtimes[selectedDate] || [];

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const dayName = ['Chủ Nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][date.getDay()];
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    return { dayName, day, month };
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  if (loading) {
    return (
      <div className="bg-surface min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="bg-surface min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/60 text-xl mb-6">Không tìm thấy phim</p>
          <button
            onClick={() => navigate('/movies')}
            className="bg-brand text-white px-8 py-3 rounded-full font-bold hover:bg-brand-dark transition-all"
          >
            Quay Lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen">
      {/* Hero Section with Backdrop */}
      <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.4 }}
          transition={{ duration: 1.5 }}
          src={`http://localhost:3000/${movie.thumbnail}`}
          alt={movie.title}
          className="w-full h-full object-cover blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />
        
        <div className="absolute inset-0 flex items-end">
          <div className="container mx-auto px-6 pb-20">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8 group"
            >
              <ArrowLeft size={20} weight="bold" className="group-hover:-translate-x-1 transition-transform" />
              QUAY LẠI
            </motion.button>
            
            <div className="flex flex-col md:flex-row gap-12 items-end">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="hidden md:block w-64 shrink-0 aspect-[2/3] rounded-[2rem] overflow-hidden shadow-2xl border border-white/10"
              >
                <img
                  src={`http://localhost:3000/${movie.thumbnail}`}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              <div className="flex-grow">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <div className="flex flex-wrap gap-3 mb-6">
                    {movie.genres?.map(g => (
                      <span key={g.id} className="px-3 py-1 rounded-full bg-brand/20 border border-brand/30 text-brand text-[10px] font-bold uppercase tracking-widest">
                        {g.name}
                      </span>
                    ))}
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/60 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                      <Star size={12} weight="fill" className="text-amber-500" />
                      8.5 / 10
                    </span>
                  </div>
                  <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight tracking-tight">
                    {movie.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-8 text-white/60 text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <Clock size={20} weight="bold" className="text-brand" />
                      {movie.duration || '120 phút'}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={20} weight="bold" className="text-brand" />
                      {movie.release_year}
                    </div>
                    <div className="flex items-center gap-2">
                      <SpeakerHigh size={20} weight="bold" className="text-brand" />
                      {movie.language}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-16">
            <section>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1.5 h-8 bg-brand rounded-full" />
                <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">Cốt truyện</h2>
              </div>
              <p className="text-lg text-white/60 leading-relaxed max-w-3xl">
                {movie.description || "Nội dung phim đang được cập nhật..."}
              </p>
            </section>

            <section>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-8 bg-brand rounded-full" />
                  <h2 className="text-2xl font-display font-bold text-white uppercase tracking-wider">Lịch Chiếu</h2>
                </div>
              </div>

              {/* Date Selector List */}
              {availableDates.length > 0 && (
                <div className="mb-8 overflow-x-auto pb-4">
                  <div className="flex gap-4 min-w-max">
                    {availableDates.map((date) => {
                      const { dayName, day, month } = formatDate(date);
                      return (
                        <motion.button
                          key={date}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          whileHover={{ scale: 1.05 }}
                          onClick={() => setSelectedDate(date)}
                          className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all min-w-[100px] ${
                            selectedDate === date
                              ? 'bg-brand border-brand shadow-lg shadow-brand/20'
                              : 'bg-white/5 border-white/10 hover:bg-white/10'
                          }`}
                        >
                          <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${
                            selectedDate === date ? 'text-white' : 'text-white/40'
                          }`}>
                            {dayName}
                          </span>
                          <span className={`text-2xl font-display font-bold ${
                            selectedDate === date ? 'text-white' : 'text-white'
                          }`}>
                            {day}
                          </span>
                          <span className={`text-xs font-bold uppercase tracking-widest ${
                            selectedDate === date ? 'text-white/70' : 'text-white/30'
                          }`}>
                            Tháng {month}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              )}

              {filteredShowtimes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredShowtimes.map((st) => (
                    <motion.button
                      key={st.showtimeId}
                      whileHover={{ y: -4 }}
                      onClick={() => navigate(`/booking/${st.showtimeId}`, { state: { movie, selectedDate, showtime: st } })}
                      className="group p-6 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white hover:text-surface hover:border-white transition-all text-left flex items-center justify-between"
                    >
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl font-display font-bold tracking-tight">{st.time}</span>
                          <span className="px-2 py-0.5 rounded-lg bg-brand/20 text-brand text-[10px] font-bold group-hover:bg-brand/10 group-hover:text-brand">2D</span>
                        </div>
                        <p className="text-xs font-bold uppercase tracking-widest opacity-40 group-hover:opacity-60">{st.roomName || "RAP 01"}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold uppercase tracking-widest opacity-40 group-hover:opacity-60 mb-1">Giá vé</p>
                        <p className="font-mono font-bold text-lg">{formatPrice(movie.ticket_price || 50000)}</p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center rounded-[2rem] border border-dashed border-white/10">
                  <Info size={48} weight="duotone" className="mx-auto text-white/20 mb-4" />
                  <p className="text-white/40 font-medium">Không có suất chiếu cho ngày này.</p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar / Trailer */}
          <div className="lg:col-span-4 space-y-12">
            <div className="sticky top-32">
              <div className="relative aspect-video rounded-[2rem] overflow-hidden group cursor-pointer mb-8" onClick={() => setShowTrailer(true)}>
                <img
                  src={`http://localhost:3000/${movie.thumbnail}`}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-50"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-brand flex items-center justify-center shadow-2xl shadow-brand/40 group-hover:scale-110 transition-transform">
                    <Play size={24} weight="fill" className="text-white translate-x-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Official Trailer</p>
                  <p className="text-white font-bold">{movie.title}</p>
                </div>
              </div>

              <div className="p-8 rounded-[2rem] border border-white/5 bg-surface-elevated/50 space-y-6">
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">Đạo diễn</h4>
                  <p className="text-white font-medium">Christopher Nolan</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">Diễn viên</h4>
                  <p className="text-white font-medium">Cillian Murphy, Emily Blunt, Matt Damon</p>
                </div>
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 mb-2">Nhà sản xuất</h4>
                  <p className="text-white font-medium">Universal Pictures</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trailer Modal */}
      <AnimatePresence>
        {showTrailer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/95 backdrop-blur-xl"
            onClick={() => setShowTrailer(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video rounded-[2rem] overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setShowTrailer(false)}
                className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand transition-colors z-10"
              >
                <ArrowLeft size={24} weight="bold" />
              </button>
              <iframe
                src={`https://www.youtube.com/embed/${movie.video_path?.split('v=')[1] || movie.video_path}`}
                className="w-full h-full"
                allowFullScreen
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
