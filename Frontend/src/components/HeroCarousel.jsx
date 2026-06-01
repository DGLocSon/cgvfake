import React, { useState, useEffect } from 'react';
import { Play, Calendar, ChevronLeft, ChevronRight, Star } from 'lucide-react';

export default function HeroCarousel({ movies, onWatchTrailer, onBookTicket }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const featuredMovies = movies.filter(movie => movie.isHot);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredMovies.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + featuredMovies.length) % featuredMovies.length);
  };

  if (featuredMovies.length === 0) return null;

  const currentMovie = featuredMovies[currentIndex];

  return (
    <div className="hero-carousel-container">
      {/* Background slide */}
      <div 
        className="carousel-backdrop" 
        style={{ backgroundImage: `url(${currentMovie.backdrop})` }}
      >
        <div className="carousel-overlay-gradient"></div>
      </div>

      {/* Content wrapper */}
      <div className="carousel-content-wrapper">
        <div className="carousel-grid">
          {/* Movie Poster */}
          <div className="carousel-poster-column">
            <img 
              src={currentMovie.poster} 
              alt={currentMovie.title} 
              className="carousel-poster-img"
            />
            {currentMovie.isHot && <span className="hot-movie-badge">HOT</span>}
          </div>

          {/* Movie details */}
          <div className="carousel-info-column">
            <div className="movie-meta-info">
              <span className={`rating-badge ${currentMovie.rating.toLowerCase()}`}>
                {currentMovie.rating}
              </span>
              <span className="movie-format-tags">
                {currentMovie.formats.join(' / ')}
              </span>
              {currentMovie.score > 0 && (
                <span className="movie-rating-stars">
                  <Star size={16} className="star-filled" />
                  <strong>{currentMovie.score}</strong>/10
                </span>
              )}
            </div>

            <h1 className="carousel-movie-title">{currentMovie.title}</h1>
            <h3 className="carousel-movie-subtitle">{currentMovie.originalTitle}</h3>
            
            <p className="carousel-movie-genre">{currentMovie.genre} | {currentMovie.duration} phút</p>
            <p className="carousel-movie-synopsis">{currentMovie.synopsis}</p>

            <div className="carousel-action-buttons">
              <button 
                className="btn-primary-cgv"
                onClick={() => onBookTicket(currentMovie)}
              >
                <Calendar size={18} />
                <span>ĐẶT VÉ NGAY</span>
              </button>
              <button 
                className="btn-outline-cgv"
                onClick={() => onWatchTrailer(currentMovie)}
              >
                <Play size={18} />
                <span>XEM TRAILER</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Controls */}
      <button className="carousel-control-btn prev" onClick={handlePrev}>
        <ChevronLeft size={24} />
      </button>
      <button className="carousel-control-btn next" onClick={handleNext}>
        <ChevronRight size={24} />
      </button>

      {/* Dots indicators */}
      <div className="carousel-dots-container">
        {featuredMovies.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          ></button>
        ))}
      </div>
    </div>
  );
}
