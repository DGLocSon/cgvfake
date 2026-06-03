import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">CGV Cinema</h3>
            <p className="text-sm leading-relaxed">
              Hệ thống rạp chiếu phim hiện đại nhất tại Việt Nam.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Liên Kết Nhanh</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition">Trang Chủ</Link></li>
              <li><Link to="/movies" className="hover:text-white transition">Phim Đang Chiếu</Link></li>
              <li><a href="#" className="hover:text-white transition">Giá Vé</a></li>
              <li><a href="#" className="hover:text-white transition">Khuyến Mãi</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-bold mb-4">Hỗ Trợ</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Câu Hỏi Thường Gặp</a></li>
              <li><a href="#" className="hover:text-white transition">Liên Hệ</a></li>
              <li><a href="#" className="hover:text-white transition">Điều Khoản Sử Dụng</a></li>
              <li><a href="#" className="hover:text-white transition">Chính Sách Bảo Mật</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-4">Liên Hệ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>1900 1234</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>support@cgv.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Hà Nội, TP.HCM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <p className="text-sm">
              &copy; 2024 CGV Cinema. Tất cả các quyền được bảo lưu.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">
                f
              </a>
              <a href="#" className="hover:text-white transition">
                📷
              </a>
              <a href="#" className="hover:text-white transition">
                ▶
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
