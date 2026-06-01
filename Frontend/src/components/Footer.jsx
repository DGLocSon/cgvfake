import React from 'react';
import { PhoneCall, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="cgv-footer">
      <div className="footer-top-links">
        <div className="footer-container links-grid">
          <div className="footer-col">
            <h4>CGV Việt Nam</h4>
            <ul>
              <li><a href="#about">Giới Thiệu</a></li>
              <li><a href="#jobs">Tuyển Dụng</a></li>
              <li><a href="#press">Tin Tức & Truyền Thông</a></li>
              <li><a href="#advertise">Quảng Cáo CGV</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Điều Khoản Sử Dụng</h4>
            <ul>
              <li><a href="#terms">Điều Khoản Chung</a></li>
              <li><a href="#terms-purchase">Điều Khoản Giao Dịch</a></li>
              <li><a href="#privacy">Chính Sách Thanh Toán</a></li>
              <li><a href="#privacy-policy">Chính Sách Bảo Mật</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Chăm Sóc Khách Hàng</h4>
            <ul>
              <li><a href="#hotline">Hotline: 1900 6017</a></li>
              <li><a href="#hours">Giờ làm việc: 8:00 - 22:00</a></li>
              <li><a href="#email">Email: hoidap@cgv.vn</a></li>
              <li><a href="#faq">Câu Hỏi Thường Gặp</a></li>
            </ul>
          </div>
          <div className="footer-col social-col">
            <h4>Kết Nối Với Chúng Tôi</h4>
            <div className="social-row">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-icon-btn fb" title="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-icon-btn yt" title="Youtube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-icon-btn ig" title="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
            
            <h4 className="app-download-title">Tải Ứng Dụng CGV</h4>
            <div className="store-buttons">
              <a href="#appstore" className="store-btn">
                <span>App Store</span>
              </a>
              <a href="#googleplay" className="store-btn">
                <span>Google Play</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-info">
        <div className="footer-container info-flex">
          <div className="company-details">
            <h3>CÔNG TY TNHH CJ CGV VIETNAM</h3>
            <p><MapPin size={12} style={{ marginRight: '6px' }} /> Lầu 5, Tòa nhà Vista, 628C Xa Lộ Hà Nội, Phường An Phú, Quận 2, TP. Hồ Chí Minh</p>
            <p><PhoneCall size={12} style={{ marginRight: '6px' }} /> Hotline: 1900 6017 | <Mail size={12} style={{ marginRight: '6px' }} /> Email: hoidap@cgv.vn</p>
            <p>Giấy CNĐKDN: 0303675393, đăng ký lần đầu ngày 31/07/2008, cấp bởi Sở KHĐT TP.HCM</p>
          </div>
          <div className="bct-logo">
            {/* Ministry of Industry and Trade Vietnam verified badge */}
            <span className="gov-badge">ĐÃ ĐĂNG KÝ BỘ CÔNG THƯƠNG</span>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <p>&copy; {new Date().getFullYear()} CJ CGV. All rights reserved.</p>
      </div>
    </footer>
  );
}
