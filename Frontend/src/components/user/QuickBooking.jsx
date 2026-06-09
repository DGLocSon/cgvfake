import { useState } from 'react';
import { MapPin, Calendar, Clock, MagnifyingGlass } from '@phosphor-icons/react';

export default function QuickBooking() {
  const [formData, setFormData] = useState({
    location: '',
    date: '',
    time: '',
  });

  const locations = ['CGV Vincom Bà Triệu', 'CGV Nguyễn Chí Thanh', 'CGV Aeon Hà Đông', 'CGV Vincom Center Landmark 81'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search:', formData);
  };

  return (
    <section className="relative z-20 -mt-16 container mx-auto px-6">
      <div className="bg-surface-elevated/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 lg:p-10 shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="shrink-0">
            <h2 className="text-2xl font-display font-bold text-white mb-2">Đặt Vé Nhanh</h2>
            <p className="text-sm text-white/40">Tìm suất chiếu gần bạn nhất</p>
          </div>

          <form onSubmit={handleSearch} className="flex-grow grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 items-end">
            {/* Location */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
                <MapPin size={16} weight="bold" className="text-brand" />
                Rạp Chiếu
              </label>
              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-4 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all appearance-none"
              >
                <option value="" className="bg-surface">Chọn Rạp</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="bg-surface">
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
                <Calendar size={16} weight="bold" className="text-brand" />
                Ngày
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-4 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all [color-scheme:dark]"
              />
            </div>

            {/* Time */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/50">
                <Clock size={16} weight="bold" className="text-brand" />
                Suất Chiếu
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 px-4 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all appearance-none"
              >
                <option value="" className="bg-surface">Chọn Suất</option>
                <option value="09:00" className="bg-surface">09:00</option>
                <option value="12:00" className="bg-surface">12:00</option>
                <option value="15:00" className="bg-surface">15:00</option>
                <option value="18:00" className="bg-surface">18:00</option>
                <option value="21:00" className="bg-surface">21:00</option>
              </select>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-brand hover:bg-brand-dark text-white font-bold h-[52px] rounded-2xl transition-all shadow-lg shadow-brand/20 active:scale-95 flex items-center justify-center gap-2 px-8"
            >
              <MagnifyingGlass size={20} weight="bold" />
              TÌM KIẾM
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
