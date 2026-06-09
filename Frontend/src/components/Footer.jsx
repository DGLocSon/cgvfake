import { Link } from 'react-router-dom';
import { Envelope, Phone, MapPin, FacebookLogo, InstagramLogo, YoutubeLogo, Ticket } from '@phosphor-icons/react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface-elevated text-white/50 border-t border-white/5 mt-24">
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 mb-16">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform duration-300">
                <Ticket size={20} weight="fill" className="text-white" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                CGV CINEMA
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-8">
              Trải nghiệm điện ảnh đỉnh cao với công nghệ hiện đại nhất. Mang cả thế giới điện ảnh đến gần bạn hơn.
            </p>
            <div className="flex gap-4">
              {[
                { icon: FacebookLogo, label: 'Facebook' },
                { icon: InstagramLogo, label: 'Instagram' },
                { icon: YoutubeLogo, label: 'Youtube' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-brand hover:border-brand transition-all"
                  aria-label={social.label}
                >
                  <social.icon size={20} weight="bold" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-2">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Sản Phẩm</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/movies" className="hover:text-white transition-colors">Phim Đang Chiếu</Link></li>
              <li><Link to="/movies" className="hover:text-white transition-colors">Phim Sắp Chiếu</Link></li>
              <li><a href="#" className="hover:text-white transition-colors">CGV MAX</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Rạp IMAX</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Hỗ Trợ</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Câu Hỏi Thường Gặp</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Liên Hệ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Điều Khoản</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bảo Mật</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-6">Liên Hệ</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-brand shrink-0" weight="bold" />
                <div>
                  <p className="text-white font-medium mb-1">Tổng đài chăm sóc khách hàng</p>
                  <p>1900 1234 (9:00 - 22:00)</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Envelope size={18} className="text-brand shrink-0" weight="bold" />
                <div>
                  <p className="text-white font-medium mb-1">Email</p>
                  <p>hoidap@cgv.vn</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand shrink-0" weight="bold" />
                <div>
                  <p className="text-white font-medium mb-1">Địa chỉ</p>
                  <p>Hà Nội, Đà Nẵng, TP. Hồ Chí Minh</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs tracking-tight">
            &copy; {currentYear} CJ CGV Vietnam. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
