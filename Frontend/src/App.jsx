import React, { useState, useRef } from 'react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import QuickBooking from './components/QuickBooking';
import MovieList from './components/MovieList';
import Promotions from './components/Promotions';
import ExclusiveFormats from './components/ExclusiveFormats';
import Footer from './components/Footer';
import TrailerModal from './components/TrailerModal';
import SeatMapModal from './components/SeatMapModal';
import { movies } from './data/mockData';

export default function App() {
  const [currentCity, setCurrentCity] = useState('Hồ Chí Minh');
  
  // Trailer Modal State
  const [activeTrailerMovie, setActiveTrailerMovie] = useState(null);
  
  // Seating Map Booking State
  const [activeBookingInfo, setActiveBookingInfo] = useState(null);

  // References for scrolling
  const quickBookingRef = useRef(null);

  const handleWatchTrailer = (movie) => {
    setActiveTrailerMovie(movie);
  };

  const handleBookTicket = (movie) => {
    // Scroll to quick booking panel
    if (quickBookingRef.current) {
      quickBookingRef.current.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Auto-select the movie in the quick booking component by updating a temporary state or just alert
    // To make it fully working, we can alert the user to select the remaining options in the quick booker,
    // or we can let the Quick booking load it. Let's make it easy: scroll and highlight the quick booking section.
  };

  const handleShowtimeSelect = (showtimeInfo, movie, cinema, date) => {
    setActiveBookingInfo({
      showtimeInfo,
      movie,
      cinema,
      date
    });
  };

  const handleQuickBookingHeaderClick = () => {
    if (quickBookingRef.current) {
      quickBookingRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="cgv-app-wrapper">
      {/* Header */}
      <Header 
        currentCity={currentCity} 
        setCurrentCity={setCurrentCity}
        onQuickBookingClick={handleQuickBookingHeaderClick}
      />

      {/* Main Content */}
      <main>
        {/* Banner Carousel */}
        <HeroCarousel 
          movies={movies} 
          onWatchTrailer={handleWatchTrailer}
          onBookTicket={handleBookTicket}
        />

        {/* Quick Booking Anchor */}
        <div ref={quickBookingRef}>
          <QuickBooking 
            currentCity={currentCity}
            onShowtimeSelect={handleShowtimeSelect}
          />
        </div>

        {/* Movie Listing (Now Showing / Coming Soon) */}
        <MovieList 
          movies={movies}
          onWatchTrailer={handleWatchTrailer}
          onBookTicket={handleBookTicket}
        />

        {/* Exclusive Cinema Tech Showcase */}
        <ExclusiveFormats />

        {/* Promotions */}
        <Promotions />
      </main>

      {/* Footer */}
      <Footer />

      {/* Trailer Video Modal Dialog */}
      <TrailerModal 
        isOpen={!!activeTrailerMovie}
        movieTitle={activeTrailerMovie?.title || ''}
        trailerUrl={activeTrailerMovie?.trailerUrl || ''}
        onClose={() => setActiveTrailerMovie(null)}
      />

      {/* Seating Map Interactive Booking Dialog */}
      {activeBookingInfo && (
        <SeatMapModal 
          isOpen={!!activeBookingInfo}
          showtimeInfo={activeBookingInfo.showtimeInfo}
          movie={activeBookingInfo.movie}
          cinema={activeBookingInfo.cinema}
          date={activeBookingInfo.date}
          onClose={() => setActiveBookingInfo(null)}
        />
      )}
    </div>
  );
}
