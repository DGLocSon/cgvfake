import { useState, useEffect } from 'react';
import { 
  Plus, 
  Calendar,
  Clock,
  MapPin,
  Trash,
  PencilSimple,
  Info
} from '@phosphor-icons/react';
import AdminHeader from '../../components/admin/AdminHeader';
import { showtimeAPI } from '../../services/api';
import { motion, AnimatePresence } from 'motion/react';

export default function ShowtimeManagement() {
  const [showtimes, setShowtimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
  const fetchShowtimes = async () => {
    try {
      const res = await showtimeAPI.getAllShowtimes();
      setShowtimes(res.data || []);
    } catch (error) {
      console.error('Error fetching showtimes:', error);
    } finally {
      setLoading(false);
    }
  };

  fetchShowtimes();
}, []);

  return (
    <div className="pb-20">
      <AdminHeader title="Lịch Chiếu" />

      <div className="p-10 space-y-8">
        {/* Top bar */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 bg-surface-elevated/50 border border-white/5 p-8 rounded-[2.5rem] shadow-xl">
          <div className="flex items-center gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Chọn ngày xem</label>
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-1.5 pr-4">
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-transparent border-none text-white text-sm font-bold p-2 outline-none [color-scheme:dark]"
                />
              </div>
            </div>

            <div className="h-12 w-px bg-white/5 mx-2" />

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] ml-2">Lọc theo rạp</label>
              <select className="bg-white/5 border border-white/10 rounded-2xl px-6 py-3.5 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all appearance-none min-w-[200px]">
                <option value="" className="bg-surface">Tất cả rạp</option>
                <option value="1" className="bg-surface">RAP 01</option>
                <option value="2" className="bg-surface">RAP 02</option>
              </select>
            </div>
          </div>

          <button className="flex items-center gap-2 bg-brand text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-dark transition-all shadow-xl shadow-brand/20 active:scale-95 whitespace-nowrap self-end">
            <Plus size={20} weight="bold" />
            TẠO SUẤT CHIẾU
          </button>
        </div>

        {/* Showtimes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence>
            {showtimes.map((showtime, i) => (
              <motion.div
                key={showtime.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="group bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] p-8 hover:border-brand/30 transition-all shadow-2xl relative overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand">
                      <Clock size={32} weight="duotone" />
                    </div>
                    <div className="flex gap-2">
                      <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/20 hover:text-brand hover:bg-brand/10 transition-all">
                        <PencilSimple size={18} weight="bold" />
                      </button>
                      <button className="w-10 h-10 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center text-white/20 hover:text-rose-500 hover:bg-rose-500/10 transition-all">
                        <Trash size={18} weight="bold" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-6 group-hover:text-brand transition-colors line-clamp-1">
                    {showtime.movie?.title || 'Phim đã xóa'}
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-white/40 text-sm font-medium">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-brand">
                        <Calendar size={18} weight="bold" />
                      </div>
                      {showtime.date}
                    </div>
                    <div className="flex items-center gap-4 text-white/40 text-sm font-medium">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-brand">
                        <Clock size={18} weight="bold" />
                      </div>
                      <span className="text-white font-bold">{showtime.start_time}</span>
                      <span className="text-xs opacity-50">~ {showtime.end_time || '22:30'}</span>
                    </div>
                    <div className="flex items-center gap-4 text-white/40 text-sm font-medium">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-brand">
                        <MapPin size={18} weight="bold" />
                      </div>
                      {showtime.room?.name || 'RAP 01'}
                    </div>
                  </div>

                  <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold text-white/20 uppercase tracking-widest mb-1">Vé đã bán</p>
                      <p className="text-white font-mono font-bold">45 / 120</p>
                    </div>
                    <div className="w-24 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-brand rounded-full" style={{ width: '38%' }} />
                    </div>
                  </div>
                </div>
                
                {/* Decoration */}
                <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-brand/5 rounded-full blur-3xl group-hover:bg-brand/10 transition-all duration-700" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {loading && (
          <div className="p-20 text-center">
            <div className="w-12 h-12 border-4 border-brand border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-white/20 font-bold uppercase tracking-[0.2em] text-xs">Đang tải lịch chiếu...</p>
          </div>
        )}

        {!loading && showtimes.length === 0 && (
          <div className="p-20 text-center bg-surface-elevated/30 rounded-[3rem] border border-dashed border-white/10">
            <Info size={64} weight="duotone" className="mx-auto text-white/10 mb-6" />
            <h3 className="text-xl font-bold text-white mb-2">Chưa có lịch chiếu</h3>
            <p className="text-white/40 max-w-xs mx-auto">Hãy bắt đầu bằng cách thêm suất chiếu mới cho các bộ phim đang có.</p>
          </div>
        )}
      </div>
    </div>
  );
}
