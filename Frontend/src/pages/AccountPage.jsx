import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, LogOut, Ticket } from 'lucide-react';

export default function AccountPage() {
  const navigate = useNavigate();
  // Fix: initialize user directly from localStorage to avoid setState-in-effect warning
  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  });
  const [bookings] = useState([]); // Fix: removed unused setBookings

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
    // TODO: Fetch user bookings from API
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="bg-gray-900 min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">Tài Khoản Của Tôi</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              <LogOut size={20} />
              Đăng Xuất
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* User Profile Card */}
            <div className="md:col-span-1">
              <div className="bg-gray-800 rounded-lg p-8 text-center">
                <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User size={48} className="text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">{user.name}</h2>
                <p className="text-gray-400 text-sm">Thành Viên</p>

                <div className="border-t border-gray-700 mt-6 pt-6">
                  <button className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg transition font-semibold">
                    Chỉnh Sửa Hồ Sơ
                  </button>
                </div>
              </div>
            </div>

            {/* Account Details */}
            <div className="md:col-span-2">
              <div className="bg-gray-800 rounded-lg p-8 mb-8">
                <h3 className="text-2xl font-bold text-white mb-6">Thông Tin Tài Khoản</h3>

                <div className="space-y-6">
                  {/* Name */}
                  <div className="pb-6 border-b border-gray-700">
                    <label className="block text-gray-400 text-sm font-semibold mb-2">
                      Họ và Tên
                    </label>
                    <div className="flex items-center gap-3 text-white">
                      <User size={20} className="text-red-600" />
                      <p>{user.name}</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="pb-6 border-b border-gray-700">
                    <label className="block text-gray-400 text-sm font-semibold mb-2">
                      Email
                    </label>
                    <div className="flex items-center gap-3 text-white">
                      <Mail size={20} className="text-red-600" />
                      <p>{user.email}</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-gray-400 text-sm font-semibold mb-2">
                      Số Điện Thoại
                    </label>
                    <div className="flex items-center gap-3 text-white">
                      <Phone size={20} className="text-red-600" />
                      <p>{user.phone || 'Chưa cập nhật'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bookings */}
              <div className="bg-gray-800 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                  <Ticket size={24} />
                  Lịch Sử Đặt Vé
                </h3>

                {bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="bg-gray-700 rounded-lg p-4 flex justify-between items-center"
                      >
                        <div>
                          <p className="text-white font-semibold">{booking.movieTitle}</p>
                          <p className="text-gray-400 text-sm">{booking.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-red-500 font-bold">
                            {booking.totalPrice}
                          </p>
                          <p className="text-gray-400 text-sm">{booking.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-400 mb-4">Bạn chưa đặt vé nào</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}