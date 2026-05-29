import React, { useState } from 'react';
import { Star, Play, Calendar, Eye } from 'lucide-react';

export default function MovieList({ movies, onWatchTrailer, onBookTicket }) {
  const [activeTab, setActiveTab] = useState('showing'); // 'showing' | 'upcoming'

  const showingMovies = movies.filter(m => m.isNowShowing);
  const upcomingMovies = movies.filter(m => !m.isNowShowing);

  const currentMovies = activeTab === 'showing' ? showingMovies : upcomingMovies;

  const getRatingBadgeClass = (rating) => {
    switch (rating.toUpperCase()) {
      case 'P': return 'badge-p';
      case 'C13': return 'badge-c13';
      case 'C16': return 'badge-c16';
      case 'C18': return 'badge-c18';
      default: return 'badge-general';
    }
  };

  return (
    <section className="movie-list-section" id="phim">
      <div className="section-container">
        {/* Tab triggers */}
        <div className="section-tabs-header">
          <button 
            className={`tab-trigger-btn ${activeTab === 'showing' ? 'active' : ''}`}
            onClick={() => setActiveTab('showing')}
          >
            PHIM ĐANG CHIẾU
          </button>
          <button 
            className={`tab-trigger-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            PHIM SẮP CHIẾU
          </button>
        </div>

        {/* Movie Grid */}
        <div className="movie-grid">
          {currentMovies.map((movie) => (
            <div className="movie-card-item" key={movie.id}>
              {/* Poster frame */}
              <div className="movie-poster-frame">
                <img 
                  src={movie.poster} 
                  alt={movie.title} 
                  className="movie-poster-img"
                  loading="lazy"
                />
                
                {/* Format Badges (e.g. IMAX / 4DX) */}
                <div className="movie-format-badges">
                  {movie.formats.slice(0, 2).map((fmt, i) => (
                    <span key={i} className="fmt-badge">{fmt}</span>
                  ))}
                </div>

                {/* Rating Badge */}
                <span className={`movie-rating-badge ${getRatingBadgeClass(movie.rating)}`}>
                  {movie.rating}
                </span>

                {/* Hot Movie Indicator */}
                {movie.isHot && <span className="hot-tag">HOT</span>}

                {/* Interactive Card Hover Overlay */}
                <div className="movie-card-hover-overlay">
                  <div className="overlay-details">
                    <p className="overlay-synopsis">{movie.synopsis.slice(0, 100)}...</p>
                    <div className="overlay-meta">
                      <p><strong>Đạo diễn:</strong> {movie.director}</p>
                      <p><strong>Khởi chiếu:</strong> {new Date(movie.releaseDate).toLocaleDateString('vi-VN')}</p>
                    </div>
                  </div>
                  
                  <div className="overlay-actions">
                    <button 
                      className="overlay-btn btn-trailer"
                      onClick={() => onWatchTrailer(movie)}
                    >
                      <Play size={14} />
                      <span>Xem Trailer</span>
                    </button>
                    
                    {movie.isNowShowing ? (
                      <button 
                        className="overlay-btn btn-book-ticket"
                        onClick={() => onBookTicket(movie)}
                      >
                        <Calendar size={14} />
                        <span>Mua Vé</span>
                      </button>
                    ) : (
                      <button 
                        className="overlay-btn btn-coming-soon"
                        disabled
                      >
                        <Eye size={14} />
                        <span>Sắp Chiếu</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Title & Info */}
              <div className="movie-card-info">
                <h3 className="movie-card-title" title={movie.title}>{movie.title}</h3>
                <p className="movie-card-genre">{movie.genre}</p>
                <div className="movie-card-score-wrap">
                  {movie.isNowShowing ? (
                    <>
                      <Star size={16} className="star-filled" />
                      <span className="score-num">{movie.score}</span>
                      <span className="duration-text">| {movie.duration} phút</span>
                    </>
                  ) : (
                    <span className="release-date-announce">Khởi chiếu: {new Date(movie.releaseDate).toLocaleDateString('vi-VN')}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
