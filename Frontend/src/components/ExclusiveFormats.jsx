import React from 'react';
import { Sparkles } from 'lucide-react';
import { specialTheaterFormats } from '../data/mockData';

export default function ExclusiveFormats() {
  return (
    <section className="exclusive-formats-section" id="trai-nghiem">
      <div className="section-container">
        <div className="section-header-title text-center">
          <Sparkles size={24} className="icon-gold" />
          <h2>TRẢI NGHIỆM ĐIỆN ẢNH ĐẲNG CẤP</h2>
          <p className="section-subtitle">Chỉ có tại CGV Cinemas - Khám phá các công nghệ chiếu phim hàng đầu thế giới</p>
        </div>

        <div className="formats-grid">
          {specialTheaterFormats.map((fmt, i) => (
            <div 
              key={i} 
              className="format-card" 
              style={{ '--format-color': fmt.color }}
            >
              <div className="format-card-glow"></div>
              <div className="format-card-content">
                <span className="format-tagline">{fmt.tagline}</span>
                <h3 className="format-title">{fmt.name}</h3>
                <p className="format-desc">{fmt.desc}</p>
                <div className="format-action">
                  <a href="#rap" className="format-link">Xem danh sách rạp tương thích &rarr;</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
