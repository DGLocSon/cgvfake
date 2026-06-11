import { useState, useEffect } from 'react';
import { 
  Plus, 
  PencilSimple, 
  Trash, 
  MagnifyingGlass, 
  FilmReel,
  Clock,
  Calendar,
  CaretLeft,
  CaretRight
} from '@phosphor-icons/react';
import AdminHeader from '../../components/admin/AdminHeader';
import { movieAPI } from '../../services/api';
import { motion, AnimatePresence } from 'motion/react';

export default function MovieManagement() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
  const fetchMovies = async () => {
    try {
      const res = await movieAPI.getAllMovies();
      setMovies(res.data.data || []);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  fetchMovies();
}, []);

  const filteredMovies = movies.filter(movie => 
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-20">
      <AdminHeader title="Quản Lý Phim" />

      <div className="p-10 space-y-8">
        {/* Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="relative w-full md:w-96 group">
            <MagnifyingGlass size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" />
            <input 
              type="text" 
              placeholder="Tìm kiếm phim theo tên..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-elevated border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all shadow-xl"
            />
          </div>

          <button className="flex items-center gap-2 bg-brand text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-dark transition-all shadow-xl shadow-brand/20 active:scale-95 whitespace-nowrap">
            <Plus size={20} weight="bold" />
            THÊM PHIM MỚI
          </button>
        </div>

        {/* Movies Table */}
        <div className="bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/5">
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Phim</th>
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Thông tin</th>
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Trạng thái</th>
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">Giá vé</th>
                <th className="px-8 py-6 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              <AnimatePresence mode="popLayout">
                {filteredMovies.map((movie) => (
                  <motion.tr 
                    key={movie.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="group hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-20 rounded-xl overflow-hidden bg-surface shadow-lg group-hover:scale-105 transition-transform">
                          <img 
                            src={`http://localhost:3000/${movie.thumbnail}`} 
                            alt={movie.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop';
                            }}
                          />
                        </div>
                        <div>
                          <p className="text-white font-bold mb-1 group-hover:text-brand transition-colors">{movie.title}</p>
                          <p className="text-white/20 text-xs font-medium">{movie.language}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-white/40 text-xs">
                          <Clock size={16} className="text-brand" />
                          {movie.duration || '120 phút'}
                        </div>
                        <div className="flex items-center gap-2 text-white/40 text-xs">
                          <Calendar size={16} className="text-brand" />
                          {movie.release_year}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                        movie.status === 'no_n_th_nh' 
                          ? 'bg-emerald-500/10 text-emerald-500' 
                          : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {movie.status === 'no_n_th_nh' ? 'Đang chiếu' : 'Sắp chiếu'}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-white font-mono font-bold">
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(movie.ticket_price || 85000)}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex justify-end gap-3">
                        <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:bg-brand hover:text-white hover:border-brand transition-all active:scale-90">
                          <PencilSimple size={18} weight="bold" />
                        </button>
                        <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:bg-rose-500/20 hover:text-rose-500 hover:border-rose-500/20 transition-all active:scale-90">
                          <Trash size={18} weight="bold" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>

          {loading && (
            <div className="p-20 text-center">
              <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-white/20 font-bold uppercase tracking-[0.2em] text-xs">Đang tải dữ liệu...</p>
            </div>
          )}

          {!loading && filteredMovies.length === 0 && (
            <div className="p-20 text-center">
              <FilmReel size={48} weight="duotone" className="mx-auto text-white/10 mb-6" />
              <p className="text-white/40 font-medium">Không tìm thấy phim nào khớp với tìm kiếm.</p>
            </div>
          )}
        </div>

        {/* Pagination Placeholder */}
        <div className="flex justify-between items-center px-4">
          <p className="text-white/20 text-xs font-bold uppercase tracking-widest">Hiển thị {filteredMovies.length} phim</p>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/20 cursor-not-allowed">
              <CaretLeft size={20} weight="bold" />
            </button>
            <button className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center text-white shadow-lg shadow-brand/20 font-bold text-xs">1</button>
            <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:bg-white/10 transition-colors font-bold text-xs">2</button>
            <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:bg-white/10 transition-colors">
              <CaretRight size={20} weight="bold" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
