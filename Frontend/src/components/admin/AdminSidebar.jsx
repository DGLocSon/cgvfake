import { Link, useLocation } from 'react-router-dom';
import { 
  ChartPieSlice, 
  FilmReel, 
  Calendar, 
  Users, 
  Ticket, 
  Door, 
  SignOut,
  House
} from '@phosphor-icons/react';
import { motion } from 'motion/react';

export default function AdminSidebar() {
  const location = useLocation();

  const menuItems = [
    { name: 'Tổng quan', path: '/admin', icon: ChartPieSlice },
    { name: 'Quản lý phim', path: '/admin/movies', icon: FilmReel },
    { name: 'Lịch chiếu', path: '/admin/showtimes', icon: Calendar },
    { name: 'Người dùng', path: '/admin/users', icon: Users },
    { name: 'Đơn đặt vé', path: '/admin/bookings', icon: Ticket },
    { name: 'Phòng chiếu', path: '/admin/rooms', icon: Door },
  ];

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-72 bg-surface-elevated border-r border-white/5 z-50 flex flex-col">
      <div className="p-8">
        <Link to="/" className="flex items-center gap-3 group mb-10">
          <div className="w-10 h-10 bg-brand rounded-xl flex items-center justify-center shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform duration-300">
            <Ticket size={24} weight="fill" className="text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            CGV ADMIN
          </span>
        </Link>

        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group ${
                  isActive 
                    ? 'bg-brand text-white shadow-lg shadow-brand/20' 
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={22} weight={isActive ? 'fill' : 'bold'} className={isActive ? 'text-white' : 'group-hover:text-brand'} />
                <span className="font-bold text-sm tracking-wide">{item.name}</span>
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto p-8 border-t border-white/5">
        <Link 
          to="/"
          className="flex items-center gap-4 px-4 py-3.5 rounded-2xl text-white/40 hover:text-white hover:bg-white/5 transition-all mb-2"
        >
          <House size={22} weight="bold" />
          <span className="font-bold text-sm tracking-wide">Về trang chủ</span>
        </Link>
        <button 
          className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl text-brand hover:bg-brand/10 transition-all"
        >
          <SignOut size={22} weight="bold" />
          <span className="font-bold text-sm tracking-wide">Đăng xuất</span>
        </button>
      </div>
    </aside>
  );
}
