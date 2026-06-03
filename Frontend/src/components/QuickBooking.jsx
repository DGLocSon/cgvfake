import { useState } from 'react';
import { MapPin, Calendar, Clock } from 'lucide-react';

export default function QuickBooking() {
  const [formData, setFormData] = useState({
    location: '',
    date: '',
    time: '',
  });

  const locations = ['Hà Nội', 'TP.HCM', 'Đà Nẵng', 'Hải Phòng'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log('Search:', formData);
  };

  return (
    <section className="bg-gradient-to-r from-red-700 to-red-900 py-12 -mt-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="bg-gray-800 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Đặt Vé Nhanh</h2>

          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Location */}
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                <MapPin size={16} className="inline mr-2" />
                Rạp Chiếu
              </label>
              <select
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white focus:border-red-500 focus:outline-none"
              >
                <option value="">Chọn Rạp</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                <Calendar size={16} className="inline mr-2" />
                Ngày
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-gray-300 text-sm font-semibold mb-2">
                <Clock size={16} className="inline mr-2" />
                Suất Chiếu
              </label>
              <select
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg py-2 px-3 text-white focus:border-red-500 focus:outline-none"
              >
                <option value="">Chọn Suất</option>
                <option value="09:00">09:00</option>
                <option value="12:00">12:00</option>
                <option value="15:00">15:00</option>
                <option value="18:00">18:00</option>
                <option value="21:00">21:00</option>
              </select>
            </div>

            {/* Search Button */}
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg transition"
              >
                Tìm Kiếm
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
