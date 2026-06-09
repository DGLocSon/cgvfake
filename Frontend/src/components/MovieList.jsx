import { Link } from 'react-router-dom';
import { Play, Ticket, Star, Clock } from '@phosphor-icons/react';
import { motion } from 'motion/react';

export default function MovieList({ movies }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {movies.map((movie, index) => (
        <motion.div
          key={movie.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
        >
          <Link
            to={`/movie/${movie.id}`}
            className="group block relative"
          >
            {/* Poster Container */}
            <div className="relative aspect-[2/3] rounded-[2rem] overflow-hidden bg-surface-elevated shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
              <img
                src={`http://localhost:3000/${movie.thumbnail}`}
                alt={movie.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:brightness-50"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop';
                }}
              />

              {/* Status Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1.5 rounded-full bg-brand text-white text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-brand/40">
                  {movie.status === 'no_n_th_nh' ? 'Đang Chiếu' : 'Sắp Chiếu'}
                </span>
              </div>

              {/* Rating/Year Overlay */}
              <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
                <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex flex-col items-center justify-center">
                  <span className="text-white text-[10px] font-bold">{movie.release_year}</span>
                </div>
              </div>

              {/* Hover Actions */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                <div className="w-16 h-16 rounded-full bg-brand flex items-center justify-center shadow-xl shadow-brand/40 scale-75 group-hover:scale-100 transition-transform duration-500">
                  <Play size={28} weight="fill" className="text-white translate-x-0.5" />
                </div>
                <span className="text-white font-bold text-sm tracking-widest uppercase">Xem Chi Tiết</span>
              </div>

              {/* Bottom Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
            </div>

            {/* Info Section */}
            <div className="mt-6 px-2">
              <div className="flex items-center gap-3 mb-2 text-white/40 text-[11px] font-bold uppercase tracking-wider">
                <div className="flex items-center gap-1">
                  <Clock size={14} weight="bold" className="text-brand" />
                  {movie.duration || '120p'}
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Star size={14} weight="fill" className="text-amber-500" />
                  8.5
                </div>
              </div>
              
              <h3 className="text-white font-display font-bold text-lg leading-tight mb-2 group-hover:text-brand transition-colors line-clamp-1">
                {movie.title}
              </h3>

              <div className="flex items-center justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[10px] text-white/30 uppercase font-bold tracking-widest mb-1">Giá vé từ</span>
                  <span className="text-white font-mono font-bold text-sm">
                    {formatPrice(movie.ticket_price || 85000)}
                  </span>
                </div>
                <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-brand hover:border-brand transition-all">
                  <Ticket size={20} weight="bold" />
                </button>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
