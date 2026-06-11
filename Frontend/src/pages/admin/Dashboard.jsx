import { 
  Users, 
  FilmReel, 
  Ticket, 
  CurrencyCircleDollar,
  ArrowUp,
  ArrowDown,
} from '@phosphor-icons/react';
import AdminHeader from '../../components/admin/AdminHeader';
import { motion } from 'motion/react';

export default function Dashboard() {
  const stats = [
    { title: 'Tổng người dùng', value: '1,284', change: '+12%', trend: 'up', icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { title: 'Phim đang chiếu', value: '24', change: '+2', trend: 'up', icon: FilmReel, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { title: 'Vé đã bán (tháng)', value: '4,820', change: '-4%', trend: 'down', icon: Ticket, color: 'text-amber-500', bg: 'bg-amber-500/10' },
    { title: 'Doanh thu (tháng)', value: '482M', change: '+18%', trend: 'up', icon: CurrencyCircleDollar, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  ];

  return (
    <div className="pb-20">
      <AdminHeader title="Bảng Điều Khiển" />
      
      <div className="p-10 space-y-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] p-8 hover:border-white/10 transition-all shadow-xl"
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center ${stat.color}`}>
                  <stat.icon size={32} weight="duotone" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold px-3 py-1 rounded-full ${
                  stat.trend === 'up' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                }`}>
                  {stat.trend === 'up' ? <ArrowUp size={14} weight="bold" /> : <ArrowDown size={14} weight="bold" />}
                  {stat.change}
                </div>
              </div>
              <p className="text-white/40 text-sm font-bold uppercase tracking-widest mb-1">{stat.title}</p>
              <h3 className="text-3xl font-display font-bold text-white">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        {/* Charts & Recent Activity Placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Revenue Chart Placeholder */}
          <div className="lg:col-span-8 bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] p-10 min-h-[400px] flex flex-col">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-xl font-display font-bold text-white mb-1">Doanh thu 7 ngày qua</h3>
                <p className="text-white/20 text-xs font-bold uppercase tracking-widest">Dữ liệu cập nhật theo thời gian thực</p>
              </div>
              <div className="flex gap-2">
                {['Ngày', 'Tuần', 'Tháng'].map(t => (
                  <button key={t} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    t === 'Tuần' ? 'bg-brand text-white' : 'bg-white/5 text-white/40 hover:text-white'
                  }`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex-grow flex items-end justify-between gap-4 pt-10">
              {[40, 60, 45, 90, 65, 80, 70].map((h, i) => (
                <div key={i} className="flex-grow flex flex-col items-center gap-4 group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    className="w-full bg-gradient-to-t from-brand/20 to-brand rounded-t-2xl relative group-hover:brightness-110 transition-all"
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-brand text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {h}M
                    </div>
                  </motion.div>
                  <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">T{i + 2}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Orders Placeholder */}
          <div className="lg:col-span-4 bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] p-10 flex flex-col">
            <h3 className="text-xl font-display font-bold text-white mb-8">Đơn vé gần đây</h3>
            <div className="space-y-6 flex-grow">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/20">
                    <Ticket size={24} weight="bold" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-white">#ORD-94{i}2</p>
                    <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">Deadpool & Wolverine</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-brand">200,000đ</p>
                    <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Thành công</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-10 py-4 rounded-2xl border border-white/5 text-white/40 text-xs font-bold uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all">
              Xem tất cả đơn hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
