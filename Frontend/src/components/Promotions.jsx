import React, { useState } from 'react';
import { Gift, ArrowRight, X, Copy, Check } from 'lucide-react';
import { promotions } from '../data/mockData';

export default function Promotions() {
  const [selectedPromo, setSelectedPromo] = useState(null);
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section className="promotions-section" id="khuyen-mai">
      <div className="section-container">
        <div className="section-header-title">
          <Gift size={24} className="icon-red" />
          <h2>TIN MỚI & ƯU ĐÃI</h2>
        </div>
        
        <div className="promotions-grid">
          {promotions.map((promo) => (
            <div 
              key={promo.id} 
              className="promo-card"
              onClick={() => setSelectedPromo(promo)}
            >
              <div className="promo-img-wrapper">
                <img src={promo.image} alt={promo.title} className="promo-img" />
                <div className="promo-overlay">
                  <span className="promo-btn">Chi Tiết <ArrowRight size={14} /></span>
                </div>
              </div>
              <div className="promo-info">
                <h3 className="promo-title">{promo.title}</h3>
                <p className="promo-desc">{promo.desc.slice(0, 70)}...</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Promo Detail Modal */}
      {selectedPromo && (
        <div className="modal-overlay" onClick={() => setSelectedPromo(null)}>
          <div className="modal-container promo-modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedPromo(null)}>
              <X size={24} />
            </button>
            <div className="promo-modal-image">
              <img src={selectedPromo.image} alt={selectedPromo.title} />
            </div>
            <div className="promo-modal-details">
              <h3>{selectedPromo.title}</h3>
              <p className="promo-modal-description">{selectedPromo.desc}</p>
              
              <div className="promo-coupon-box">
                <span className="coupon-label">MÃ KHUYẾN MÃI:</span>
                <div className="coupon-code-wrap">
                  <span className="coupon-code">{selectedPromo.code}</span>
                  <button 
                    className="copy-coupon-btn"
                    onClick={() => handleCopyCode(selectedPromo.code)}
                  >
                    {isCopied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                    <span>{isCopied ? 'Đã sao chép' : 'Sao chép mã'}</span>
                  </button>
                </div>
              </div>

              <div className="promo-terms">
                <h5>Điều kiện áp dụng:</h5>
                <ul>
                  <li>Chỉ áp dụng khi đặt vé trực tuyến thông qua ứng dụng hoặc website CGV.</li>
                  <li>Không áp dụng đồng thời với các chương trình khuyến mãi khác.</li>
                  <li>Mỗi thành viên chỉ được sử dụng mã tối đa 1 lần/tuần.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
