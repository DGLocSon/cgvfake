import React, { useState } from 'react';
import { Search, MapPin, User, LogIn, Menu, X, Calendar, Film } from 'lucide-react';

export default function Header({ currentCity, setCurrentCity, onQuickBookingClick }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const cities = ['Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Hải Phòng', 'Nha Trang', 'Cần Thơ'];

  return (
    <header className="cgv-header">
      {/* Top utility bar */}
      <div className="header-top-bar">
        <div className="header-container top-bar-flex">
          <div className="top-bar-left">
            <span className="promo-ticker">🍿 Đặt vé online ngay - Nhận ngàn quà hay!</span>
          </div>
          <div className="top-bar-right">
            {/* City Selection */}
            <div className="city-selector">
              <MapPin size={14} className="icon-red" />
              <select 
                value={currentCity} 
                onChange={(e) => setCurrentCity(e.target.value)}
                className="city-select-dropdown"
              >
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
            
            <span className="divider-vertical"></span>
            
            <a href="#thanh-vien" className="top-bar-link">
              <User size={14} />
              <span>Thành viên CGV</span>
            </a>
            <a href="#tin-tuc" className="top-bar-link">
              <span>Tin tức & Sự kiện</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main header navbar */}
      <div className="header-main-nav">
        <div className="header-container main-nav-flex">
          {/* Mobile Menu Button */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* CGV Logo */}
          <div className="cgv-logo-container">
            <a href="/" className="cgv-logo-link">
              <span className="logo-c">C</span>
              <span className="logo-g">G</span>
              <span className="logo-v">V</span>
              <span className="logo-sub">CINEMAS</span>
            </a>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="desktop-navigation">
            <ul className="nav-menu-list">
              <li>
                <a href="#phim" className="nav-menu-item">Phim</a>
              </li>
              <li>
                <a href="#lich-chieu" className="nav-menu-item">Lịch Chiếu</a>
              </li>
              <li>
                <a href="#rap" className="nav-menu-item">Rạp CGV</a>
              </li>
              <li>
                <a href="#khuyen-mai" className="nav-menu-item">Khuyến Mãi</a>
              </li>
              <li>
                <a href="#trai-nghiem" className="nav-menu-item">Trải Nghiệm</a>
              </li>
            </ul>
          </nav>

          {/* Right side actions (Search + Book button) */}
          <div className="header-actions">
            {/* Search Input */}
            <div className={`search-container ${isSearchFocused ? 'focused' : ''}`}>
              <input
                type="text"
                placeholder="Tìm phim, rạp..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="search-input"
              />
              <Search size={18} className="search-icon" />
            </div>

            {/* Quick Booking Button */}
            <button 
              className="quick-booking-btn"
              onClick={onQuickBookingClick}
            >
              <Calendar size={16} />
              <span>MUA VÉ NHANH</span>
            </button>

            {/* Account Icon */}
            <button className="auth-circle-btn" title="Đăng nhập / Đăng ký">
              <LogIn size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer navigation */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-list">
          <li>
            <a href="#phim" onClick={() => setIsMobileMenuOpen(false)}>Phim Đang Chiếu</a>
          </li>
          <li>
            <a href="#lich-chieu" onClick={() => setIsMobileMenuOpen(false)}>Lịch Chiếu</a>
          </li>
          <li>
            <a href="#rap" onClick={() => setIsMobileMenuOpen(false)}>Rạp CGV</a>
          </li>
          <li>
            <a href="#khuyen-mai" onClick={() => setIsMobileMenuOpen(false)}>Khuyến Mãi</a>
          </li>
          <li>
            <a href="#trai-nghiem" onClick={() => setIsMobileMenuOpen(false)}>Trải Nghiệm Đặc Biệt</a>
          </li>
          <li className="mobile-nav-divider"></li>
          <li>
            <a href="#thanh-vien" onClick={() => setIsMobileMenuOpen(false)}>Thành viên CGV</a>
          </li>
          <li>
            <button 
              className="mobile-quick-booking-btn" 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onQuickBookingClick();
              }}
            >
              Đặt Vé Nhanh
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
