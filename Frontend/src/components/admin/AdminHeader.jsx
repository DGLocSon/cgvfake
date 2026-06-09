import { Bell, MagnifyingGlass, User } from '@phosphor-icons/react';

export default function AdminHeader({ title }) {
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Admin' };

  return (
    <header className="h-24 flex items-center justify-between px-10 border-b border-white/5 bg-surface/50 backdrop-blur-xl sticky top-0 z-40">
      <div>
        <h1 className="text-2xl font-display font-bold text-white tracking-tight">{title}</h1>
        <p className="text-white/20 text-xs font-bold uppercase tracking-widest mt-1">Hệ thống quản lý rạp chiếu</p>
      </div>

      <div className="flex items-center gap-8">
        <div className="relative group hidden md:block">
          <MagnifyingGlass size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" />
          <input 
            type="text" 
            placeholder="Tìm kiếm nhanh..."
            className="bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all w-64"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all relative">
            <Bell size={22} weight="bold" />
            <div className="absolute top-3 right-3 w-2 h-2 bg-brand rounded-full border-2 border-surface" />
          </button>
          
          <div className="w-px h-8 bg-white/5 mx-2" />

          <div className="flex items-center gap-4 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white leading-none">{user.name}</p>
              <p className="text-[10px] font-bold text-brand uppercase tracking-widest mt-1">Quản trị viên</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-brand/20 border border-brand/20 flex items-center justify-center text-brand shadow-lg shadow-brand/10">
              <User size={24} weight="duotone" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
