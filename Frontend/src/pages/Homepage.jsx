import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { movieAPI } from '../services/api';
import MovieList from '../components/MovieList';
import HeroCarousel from '../components/HeroCarousel';
import Promotions from '../components/Promotions';
import QuickBooking from '../components/QuickBooking';

export default function Homepage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await movieAPI.getAllMovies();
        const movieData = response.data.data || [];
        setMovies(movieData);
      } catch (error) {
        console.error('Error fetching movies:', error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="bg-gray-900">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Quick Booking Section */}
      <QuickBooking />

      {/* Promotions Section */}
      <Promotions />

      {/* Now Playing Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Phim Đang Chiếu
          </h2>
          <p className="text-red-400">Những bộ phim mới nhất tại rạp</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin">
              <div className="w-12 h-12 border-4 border-red-600 border-t-white rounded-full"></div>
            </div>
          </div>
        ) : (
          <MovieList movies={movies.slice(0, 8)} />
        )}

        <div className="text-center mt-10">
          <Link
            to="/movies"
            className="inline-block bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 transition font-semibold"
          >
            Xem Tất Cả Phim
          </Link>
        </div>
      </section>

      {/* Exclusive Formats */}
      <ExclusiveFormats />
    </div>
  );
}

function ExclusiveFormats() {
  const formats = [
    {
      title: 'CGV MAX',
      description: 'Màn hình cực khổ cùng âm thanh vòm',
      icon: '🎬',
    },
    {
      title: '4DX',
      description: 'Trải nghiệm 4D độc đáo',
      icon: '🎮',
    },
    {
      title: 'IMAX',
      description: 'Hình ảnh sắc nét tuyệt vời',
      icon: '📽️',
    },
  ];

  return (
    <section className="bg-gradient-to-r from-gray-800 to-gray-900 py-16 mt-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Định Dạng Chiếu Độc Quyền
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {formats.map((format, idx) => (
            <div
              key={idx}
              className="bg-gray-700 rounded-lg p-8 text-center hover:bg-gray-600 transition"
            >
              <div className="text-5xl mb-4">{format.icon}</div>
              <h3 className="text-xl font-bold text-white mb-2">
                {format.title}
              </h3>
              <p className="text-gray-300">{format.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}