import React, { useState } from 'react';
import { X, Tv, ShieldCheck, Ticket } from 'lucide-react';

export default function SeatMapModal({ isOpen, showtimeInfo, movie, cinema, date, onClose }) {
  if (!isOpen) return null;

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingStep, setBookingStep] = useState('select-seats'); // 'select-seats' | 'checkout' | 'success'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');

  // Define seat categories
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J']; // J is Sweetbox
  const cols = Array.from({ length: 12 }, (_, i) => i + 1);

  // Hardcoded occupied seats to make it look realistic
  const occupiedSeats = ['B4', 'B5', 'C7', 'C8', 'F5', 'F6', 'F7', 'G3', 'G4', 'H10', 'H11'];

  const getSeatCategory = (row) => {
    if (row === 'J') return 'sweetbox';
    if (['D', 'E', 'F', 'G', 'H'].includes(row)) return 'vip';
    return 'standard';
  };

  const getSeatPrice = (row) => {
    const category = getSeatCategory(row);
    if (category === 'sweetbox') return 140000; // per single seat but usually sold in pairs
    if (category === 'vip') return 130000;
    return 110000;
  };

  const handleSeatClick = (seatId, row) => {
    if (occupiedSeats.includes(seatId)) return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(seat => seat !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const calculateTotal = () => {
    return selectedSeats.reduce((sum, seat) => {
      const row = seat[0];
      return sum + getSeatPrice(row);
    }, 0);
  };

  const formatCurrency = (amount) => {
    return amount.toLocaleString('vi-VN') + ' VND';
  };

  const handleProceedToCheckout = () => {
    if (selectedSeats.length === 0) {
      alert('Vui lòng chọn ít nhất một ghế để tiếp tục.');
      return;
    }
    setBookingStep('checkout');
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (!phoneNumber || !email) {
      alert('Vui lòng điền đầy đủ thông tin để nhận vé.');
      return;
    }
    setBookingStep('success');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container seat-map-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={24} />
        </button>

        {bookingStep === 'select-seats' && (
          <>
            <div className="modal-header">
              <h3>Chọn Ghế - {movie.title}</h3>
              <p className="subtitle">{cinema.name} | {date.label} lúc {showtimeInfo.time} ({showtimeInfo.format})</p>
            </div>
            
            <div className="modal-body seat-selection-body">
              {/* Screen indicator */}
              <div className="screen-container">
                <div className="screen-bar"></div>
                <p className="screen-text"><Tv size={14} style={{ marginRight: '6px' }} /> MÀN HÌNH</p>
              </div>

              {/* Seats layout */}
              <div className="seat-grid-container">
                <div className="seat-grid">
                  {rows.map((row) => (
                    <div className="seat-row" key={row}>
                      <span className="row-label">{row}</span>
                      <div className="row-seats">
                        {cols.map((col) => {
                          const seatId = `${row}${col}`;
                          const isOccupied = occupiedSeats.includes(seatId);
                          const isSelected = selectedSeats.includes(seatId);
                          const category = getSeatCategory(row);

                          let seatClass = 'seat';
                          if (isOccupied) seatClass += ' occupied';
                          else if (isSelected) seatClass += ' selected';
                          else seatClass += ` ${category}`;

                          return (
                            <button
                              key={seatId}
                              className={seatClass}
                              disabled={isOccupied}
                              title={`${seatId} - ${category.toUpperCase()} (${formatCurrency(getSeatPrice(row))})`}
                              onClick={() => handleSeatClick(seatId, row)}
                            >
                              {col}
                            </button>
                          );
                        })}
                      </div>
                      <span className="row-label">{row}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legends */}
              <div className="seat-legend">
                <div className="legend-item">
                  <div className="seat-sample standard"></div>
                  <span>Thường ({formatCurrency(110000)})</span>
                </div>
                <div className="legend-item">
                  <div className="seat-sample vip"></div>
                  <span>VIP ({formatCurrency(130000)})</span>
                </div>
                <div className="legend-item">
                  <div className="seat-sample sweetbox"></div>
                  <span>Sweetbox ({formatCurrency(140000)})</span>
                </div>
                <div className="legend-item">
                  <div className="seat-sample occupied"></div>
                  <span>Đã bán</span>
                </div>
                <div className="legend-item">
                  <div className="seat-sample selected"></div>
                  <span>Đang chọn</span>
                </div>
              </div>
            </div>

            <div className="modal-footer seat-selection-footer">
              <div className="selected-info">
                <div>
                  <span className="info-label">Ghế đã chọn: </span>
                  <span className="info-value">
                    {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'Chưa chọn'}
                  </span>
                </div>
                <div>
                  <span className="info-label">Tổng cộng: </span>
                  <span className="info-value price-total">{formatCurrency(calculateTotal())}</span>
                </div>
              </div>
              <button 
                className="booking-action-btn" 
                onClick={handleProceedToCheckout}
                disabled={selectedSeats.length === 0}
              >
                Tiếp Tục
              </button>
            </div>
          </>
        )}

        {bookingStep === 'checkout' && (
          <>
            <div className="modal-header">
              <h3>Thông Tin Thanh Toán</h3>
              <p className="subtitle">Xác nhận thông tin vé và điền thông tin liên hệ</p>
            </div>
            
            <div className="modal-body checkout-body">
              <div className="checkout-summary-card">
                <div className="movie-summary-details">
                  <h4>{movie.title}</h4>
                  <p className="movie-details-meta">
                    <span className={`rating-badge ${movie.rating.toLowerCase()}`}>{movie.rating}</span>
                    <span>{movie.duration} phút</span>
                  </p>
                </div>
                
                <div className="ticket-summary-table">
                  <div className="summary-row">
                    <span>Rạp</span>
                    <strong>{cinema.name}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Suất Chiếu</span>
                    <strong>{showtimeInfo.time} | {date.label}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Phòng Chiếu</span>
                    <strong>{showtimeInfo.room}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Ghế</span>
                    <strong>{selectedSeats.join(', ')}</strong>
                  </div>
                  <div className="summary-row divider"></div>
                  <div className="summary-row total">
                    <span>Số Tiền</span>
                    <strong className="text-primary">{formatCurrency(calculateTotal())}</strong>
                  </div>
                </div>
              </div>

              <form onSubmit={handleConfirmPayment} className="checkout-form">
                <div className="form-group">
                  <label htmlFor="checkout-email">Email Nhận Vé *</label>
                  <input
                    type="email"
                    id="checkout-email"
                    required
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="checkout-phone">Số Điện Thoại *</label>
                  <input
                    type="tel"
                    id="checkout-phone"
                    required
                    placeholder="09xxxxxxxx"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                  />
                </div>
                <div className="payment-notice">
                  <ShieldCheck size={18} />
                  <span>Vé điện tử và mã nhận vé (QR Code) sẽ được gửi đến email/số điện thoại sau khi bạn nhấn Xác Nhận.</span>
                </div>
                <div className="checkout-buttons">
                  <button type="button" className="btn-secondary" onClick={() => setBookingStep('select-seats')}>
                    Quay Lại
                  </button>
                  <button type="submit" className="btn-primary booking-action-btn">
                    Xác Nhận Đặt Vé
                  </button>
                </div>
              </form>
            </div>
          </>
        )}

        {bookingStep === 'success' && (
          <>
            <div className="modal-header text-center">
              <div className="success-icon-wrap">
                <Ticket className="ticket-success-icon" size={48} />
              </div>
              <h3 className="success-title">Đặt Vé Thành Công!</h3>
              <p className="success-subtitle">Chúc bạn xem phim vui vẻ tại CGV Cinemas</p>
            </div>
            
            <div className="modal-body success-body text-center">
              <div className="e-ticket-card">
                <div className="e-ticket-header">
                  <h4>VÉ ĐIỆN TỬ (E-TICKET)</h4>
                  <div className="ticket-code-badge">CGV-{Math.floor(100000 + Math.random() * 900000)}</div>
                </div>
                
                <div className="e-ticket-details">
                  <h5>{movie.title}</h5>
                  <div className="e-ticket-grid">
                    <div>
                      <span>Rạp:</span>
                      <strong>{cinema.name}</strong>
                    </div>
                    <div>
                      <span>Thời gian:</span>
                      <strong>{showtimeInfo.time} | {date.label}</strong>
                    </div>
                    <div>
                      <span>Phòng:</span>
                      <strong>{showtimeInfo.room}</strong>
                    </div>
                    <div>
                      <span>Ghế:</span>
                      <strong>{selectedSeats.join(', ')}</strong>
                    </div>
                  </div>
                </div>

                <div className="qr-container">
                  {/* Fake QR code using neat CSS grid or placeholder svg */}
                  <svg className="fake-qr-code" viewBox="0 0 100 100" width="130" height="130">
                    <rect width="100" height="100" fill="white" />
                    {/* QR Finder patterns */}
                    <rect x="5" y="5" width="25" height="25" fill="#000" />
                    <rect x="9" y="9" width="17" height="17" fill="#fff" />
                    <rect x="13" y="13" width="9" height="9" fill="#000" />

                    <rect x="70" y="5" width="25" height="25" fill="#000" />
                    <rect x="74" y="9" width="17" height="17" fill="#fff" />
                    <rect x="78" y="13" width="9" height="9" fill="#000" />

                    <rect x="5" y="70" width="25" height="25" fill="#000" />
                    <rect x="9" y="74" width="17" height="17" fill="#fff" />
                    <rect x="13" y="78" width="9" height="9" fill="#000" />

                    {/* Random small QR modules */}
                    <rect x="35" y="10" width="5" height="15" fill="#000" />
                    <rect x="45" y="5" width="10" height="5" fill="#000" />
                    <rect x="35" y="25" width="15" height="5" fill="#000" />
                    
                    <rect x="10" y="35" width="10" height="10" fill="#000" />
                    <rect x="25" y="45" width="5" height="15" fill="#000" />
                    <rect x="5" y="60" width="10" height="5" fill="#000" />

                    <rect x="75" y="35" width="20" height="5" fill="#000" />
                    <rect x="70" y="45" width="10" height="15" fill="#000" />
                    <rect x="85" y="65" width="10" height="25" fill="#000" />

                    <rect x="35" y="35" width="30" height="30" fill="#000" />
                    <rect x="40" y="40" width="20" height="20" fill="#fff" />
                    <rect x="45" y="45" width="10" height="10" fill="#000" />

                    <rect x="35" y="75" width="15" height="10" fill="#000" />
                    <rect x="55" y="70" width="10" height="25" fill="#000" />
                  </svg>
                  <p className="qr-hint">Đưa mã này cho nhân viên soát vé tại rạp</p>
                </div>
              </div>
              
              <div className="success-footer-actions">
                <button className="btn-primary" onClick={onClose}>
                  Hoàn Tất & Đóng
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
