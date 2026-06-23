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
  CaretRight,
  X,
  Check
} from '@phosphor-icons/react';
import AdminHeader from '../../components/admin/AdminHeader';
import { movieAPI } from '../../services/api';
import { motion, AnimatePresence } from 'motion/react';

export default function MovieManagement() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    thumbnail: '',
    video_path: '',
    description: '',
    release_year: '',
    status: 'no_n_th_nh',
    language: '',
    duration: '',
    ticket_price: ''
  });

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

  const handleEditClick = (movie) => {
    setEditingMovie(movie);
    setFormData({
      title: movie.title || '',
      thumbnail: movie.thumbnail || '',
      video_path: movie.video_path || '',
      description: movie.description || '',
      release_year: movie.release_year?.toString() || '',
      status: movie.status || 'no_n_th_nh',
      language: movie.language || '',
      duration: movie.duration || '',
      ticket_price: movie.ticket_price?.toString() || ''
    });
    setIsModalOpen(true);
  };

  const handleAddClick = () => {
    setEditingMovie(null);
    setFormData({
      title: '',
      thumbnail: '',
      video_path: '',
      description: '',
      release_year: '',
      status: 'no_n_th_nh',
      language: '',
      duration: '',
      ticket_price: ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteClick = async (movieId) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa phim này?')) {
      try {
        await movieAPI.deleteMovie(movieId);
        setMovies(prev => prev.filter(m => m.id !== movieId));
      } catch (error) {
        console.error('Error deleting movie:', error);
        alert('Lỗi xóa phim');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingMovie) {
        const res = await movieAPI.updateMovie(editingMovie.id, formData);
        setMovies(prev => prev.map(m => m.id === editingMovie.id ? res.data.data : m));
      } else {
        const res = await movieAPI.createMovie(formData);
        setMovies(prev => [...prev, res.data.data]);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error('Error submitting movie:', error);
      alert('Lỗi lưu phim');
    }
  };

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

          <button 
            onClick={handleAddClick}
            className="flex items-center gap-2 bg-brand text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-dark transition-all shadow-xl shadow-brand/20 active:scale-95 whitespace-nowrap"
          >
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
                        <button 
                          onClick={() => handleEditClick(movie)}
                          className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:bg-brand hover:text-white hover:border-brand transition-all active:scale-90"
                        >
                          <PencilSimple size={18} weight="bold" />
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(movie.id)}
                          className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:bg-rose-500/20 hover:text-rose-500 hover:border-rose-500/20 transition-all active:scale-90"
                        >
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

      {/* Edit/Add Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-surface border border-white/10 rounded-[2.5rem] p-10 w-full max-w-2xl shadow-2xl"
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-display font-bold text-white">
                  {editingMovie ? 'Chỉnh Sửa Phim' : 'Thêm Phim Mới'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/40 hover:text-white hover:bg-brand/20 hover:border-brand/20 transition-colors"
                >
                  <X size={20} weight="bold" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Tên Phim
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all"
                      placeholder="Nhập tên phim"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Ngôn Ngữ
                    </label>
                    <input
                      type="text"
                      value={formData.language}
                      onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all"
                      placeholder="Ví dụ: Tiếng Việt"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                    Ảnh Thumbnail (URL)
                  </label>
                  <input
                    type="text"
                    value={formData.thumbnail}
                    onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all"
                    placeholder="Nhập URL ảnh thumbnail"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                    Mô Tả Phim
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all resize-none"
                    placeholder="Nhập mô tả phim"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Năm Phát Hành
                    </label>
                    <input
                      type="number"
                      value={formData.release_year}
                      onChange={(e) => setFormData({ ...formData, release_year: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all"
                      placeholder="2024"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Thời Lượng (phút)
                    </label>
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all"
                      placeholder="120 phút"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                      Giá Vé (VND)
                    </label>
                    <input
                      type="number"
                      value={formData.ticket_price}
                      onChange={(e) => setFormData({ ...formData, ticket_price: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all"
                      placeholder="85000"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-white/40">
                    Trạng Thái
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all"
                  >
                    <option value="no_n_th_nh">Đang chiếu</option>
                    <option value="S_p_chi_u">Sắp chiếu</option>
                  </select>
                </div>

                <div className="flex justify-end gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-white/40 font-bold text-sm hover:text-white hover:bg-white/10 transition-all active:scale-95"
                  >
                    HỦY
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-8 py-3 rounded-xl bg-brand text-white font-bold text-sm shadow-lg shadow-brand/20 hover:bg-brand-dark transition-all active:scale-95"
                  >
                    <Check size={18} weight="bold" />
                    LƯU
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
