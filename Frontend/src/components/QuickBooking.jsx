import React, { useState, useEffect } from 'react';
import { ChevronDown, Film, MapPin, Calendar, Clock, Ticket } from 'lucide-react';
import { movies, cinemas, dates, showtimes } from '../data/mockData';

export default function QuickBooking({ currentCity, onShowtimeSelect }) {
  const [selectedMovieId, setSelectedMovieId] = useState('');
  const [selectedCinemaId, setSelectedCinemaId] = useState('');
  const [selectedDateValue, setSelectedDateValue] = useState('');
  const [availableCinemas, setAvailableCinemas] = useState([]);
  const [availableDates, setAvailableDates] = useState([]);
  const [availableShowtimes, setAvailableShowtimes] = useState([]);

  // Get only Now Showing movies for booking
  const activeMovies = movies.filter(m => m.isNowShowing);

  // Filter cinemas based on city and selected movie
  useEffect(() => {
    let filtered = cinemas;
    if (currentCity) {
      filtered = cinemas.filter(c => c.city === currentCity);
    }
    setAvailableCinemas(filtered);

    // Reset downstream selections if they are no longer valid
    if (selectedCinemaId && !filtered.find(c => c.id === selectedCinemaId)) {
      setSelectedCinemaId('');
      setSelectedDateValue('');
      setAvailableShowtimes([]);
    }
  }, [currentCity, selectedMovieId]);

  // When movie changes, reset downstream
  const handleMovieChange = (e) => {
    setSelectedMovieId(e.target.value);
    setSelectedCinemaId('');
    setSelectedDateValue('');
    setAvailableShowtimes([]);
  };

  // When cinema changes
  const handleCinemaChange = (e) => {
    setSelectedCinemaId(e.target.value);
    setSelectedDateValue('');
    setAvailableShowtimes([]);
  };

  // When date changes
  const handleDateChange = (e) => {
    setSelectedDateValue(e.target.value);
  };

  // Calculate available showtimes when movie, cinema, date are chosen
  useEffect(() => {
    if (selectedMovieId && selectedCinemaId && selectedDateValue) {
      const key = `${selectedMovieId}_${selectedCinemaId}_${selectedDateValue}`;
      const times = showtimes[key] || [];
      setAvailableShowtimes(times);
    } else {
      setAvailableShowtimes([]);
    }
  }, [selectedMovieId, selectedCinemaId, selectedDateValue]);

  const handleTimeClick = (timeInfo) => {
    const movieObj = movies.find(m => m.id === parseInt(selectedMovieId));
    const cinemaObj = cinemas.find(c => c.id === selectedCinemaId);
    const dateObj = dates.find(d => d.value === selectedDateValue);

    if (movieObj && cinemaObj && dateObj) {
      onShowtimeSelect(timeInfo, movieObj, cinemaObj, dateObj);
    }
  };

  return (
    <div className="quick-booking-panel-container">
      <div className="quick-booking-card">
        <div className="quick-booking-title">
          <Ticket size={20} className="icon-red" />
          <h3>MUA VÉ NHANH</h3>
        </div>

        <div className="quick-booking-selectors">
          {/* Movie select */}
          <div className="selector-group">
            <label><Film size={14} /> Chọn Phim</label>
            <div className="select-wrapper">
              <select value={selectedMovieId} onChange={handleMovieChange}>
                <option value="">-- Tất cả phim --</option>
                {activeMovies.map(m => (
                  <option key={m.id} value={m.id}>{m.title}</option>
                ))}
              </select>
              <ChevronDown className="select-arrow" size={16} />
            </div>
          </div>

          {/* Cinema select */}
          <div className="selector-group">
            <label><MapPin size={14} /> Chọn Rạp ({currentCity})</label>
            <div className="select-wrapper">
              <select 
                value={selectedCinemaId} 
                onChange={handleCinemaChange}
                disabled={!selectedMovieId}
              >
                <option value="">-- Chọn rạp --</option>
                {availableCinemas.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <ChevronDown className="select-arrow" size={16} />
            </div>
          </div>

          {/* Date select */}
          <div className="selector-group">
            <label><Calendar size={14} /> Chọn Ngày</label>
            <div className="select-wrapper">
              <select 
                value={selectedDateValue} 
                onChange={handleDateChange}
                disabled={!selectedCinemaId}
              >
                <option value="">-- Chọn ngày --</option>
                {dates.map(d => (
                  <option key={d.value} value={d.value}>{d.label}</option>
                ))}
              </select>
              <ChevronDown className="select-arrow" size={16} />
            </div>
          </div>
        </div>

        {/* Showtimes results */}
        {selectedMovieId && selectedCinemaId && selectedDateValue && (
          <div className="quick-booking-showtimes-results">
            <h4><Clock size={14} /> Suất chiếu khả dụng:</h4>
            {availableShowtimes.length > 0 ? (
              <div className="showtime-buttons-grid">
                {availableShowtimes.map((st, index) => (
                  <button 
                    key={index}
                    className="quick-showtime-btn"
                    onClick={() => handleTimeClick(st)}
                  >
                    <span className="time-val">{st.time}</span>
                    <span className="format-val">{st.format}</span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="no-showtimes-text">Rất tiếc, hiện rạp chưa có lịch chiếu cho phim này vào ngày đã chọn.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
