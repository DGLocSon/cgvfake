import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Clock, Calendar, DollarSign, Volume2, Play } from 'lucide-react';
import { movieAPI, showtimeAPI } from '../services/api';

export default function MovieDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [showtimes, setShowtimes] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const fetchMovieAndShowtimes = async () => {
      try {
        const movieRes = await movieAPI.getMovieById(id);
        setMovie(movieRes.data);

        const showtimesRes = await showtimeAPI.getShowtimesByMovie(id);
        const showtimesData = Array.isArray(showtimesRes.data) ? showtimesRes.data : [];
        setShowtimes(showtimesData);
      } catch (error) {
        console.error('Error fetching movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieAndShowtimes();
  }, [id]);

  const filteredShowtimes = showtimes.filter(
    (st) => st.date === selectedDate
  );

  if (loading) {
    return (
      <div className="bg-gray-900 min-h-screen flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-16 h-16 border-4 border-red-600 border-t-white rounded-full"></div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="bg-gray-900 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Không tìm thấy phim</p>
          <button
            onClick={() => navigate('/movies')}
            className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
          >
            Quay Lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 min-h-screen pb-12">
      {/* Hero Section with Poster */}
      <div className="relative h-96 bg-cover bg-center">
        <img
          src={`http://localhost:3000/${movie.thumbnail}`}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 -mt-32 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Movie Poster Card */}
          <div className="md:col-span-1">
            <div className="bg-gray-800 rounded-lg overflow-hidden shadow-2xl">
              <img
                src={`http://localhost:3000/${movie.thumbnail}`}
                alt={movie.title}
                className="w-full h-96 object-cover"
              />
              <div className="p-4">
                {movie.video_path && (
                  <button
                    onClick={() => setShowTrailer(true)}
                    className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition mb-2 flex items-center justify-center gap-2"
                  >
                    <Play size={20} fill="white" />
                    Xem Trailer
                  </button>
                )}
                <button
                  onClick={() => navigate(`/booking/${showtimes[0]?.id}`)}
                  className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition"
                >
                  Đặt Vé Ngay
                </button>
              </div>
            </div>
          </div>

          {/* Movie Info */}
          <div className="md:col-span-2">
            <h1 className="text-4xl font-bold text-white mb-2">
              {movie.title}
            </h1>

            <p className="text-red-400 text-lg font-semibold mb-6">
              Phim Đang Chiếu
            </p>

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-3">Nội Dung</h3>
              <p className="text-gray-300 leading-relaxed text-justify">
                {movie.description}
              </p>
            </div>

            {/* Movie Details Grid */}
            <div className="grid grid-cols-2 gap-6 mb-8 bg-gray-800 p-6 rounded-lg">
              {/* Release Year */}
              <div>
                <p className="text-gray-400 text-sm font-semibold mb-1">Năm Phát Hành</p>
                <p className="text-white text-lg font-bold">{movie.release_year}</p>
              </div>

              {/* Duration */}
              <div>
                <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold mb-1">
                  <Clock size={16} />
                  <span>Thời Lượng</span>
                </div>
                <p className="text-white text-lg font-bold">{movie.duration}</p>
              </div>

              {/* Language */}
              <div>
                <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold mb-1">
                  <Volume2 size={16} />
                  <span>Ngôn Ngữ</span>
                </div>
                <p className="text-white text-lg font-bold">{movie.language}</p>
              </div>

              {/* Ticket Price */}
              <div>
                <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold mb-1">
                  <DollarSign size={16} />
                  <span>Giá Vé</span>
                </div>
                <p className="text-white text-lg font-bold">{movie.ticket_price} VND</p>
              </div>

              {/* Status */}
              <div className="col-span-2">
                <p className="text-gray-400 text-sm font-semibold mb-1">Trạng Thái</p>
                <span className="inline-block bg-green-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  {movie.status === 'no_n_th_nh' ? '🎬 Đang Chiếu' : movie.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Showtimes Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Calendar size={28} />
            Lịch Chiếu
          </h2>

          {/* Date Selector */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[...Array(7)].map((_, i) => {
              const date = new Date();
              date.setDate(date.getDate() + i);
              const dateStr = date.toISOString().split('T')[0];
              const dayName = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][date.getDay()];

              return (
                <button
                  key={dateStr}
                  onClick={() => setSelectedDate(dateStr)}
                  className={`flex-shrink-0 px-4 py-2 rounded-lg font-semibold transition ${
                    selectedDate === dateStr
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <div className="text-sm">{dayName}</div>
                  <div>{date.getDate()}</div>
                </button>
              );
            })}
          </div>

          {/* Showtimes Grid */}
          {filteredShowtimes.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {filteredShowtimes.map((showtime) => (
                <button
                  key={showtime.id}
                  onClick={() => navigate(`/booking/${showtime.id}`)}
                  className="bg-gray-700 hover:bg-red-600 text-white py-3 rounded-lg transition font-semibold"
                >
                  <div className="text-lg">{showtime.startTime}</div>
                  <div className="text-xs text-gray-300">{showtime.room?.name || 'Rạp'}</div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-800 rounded-lg">
              <p className="text-gray-400">Không có lịch chiếu cho ngày này</p>
            </div>
          )}
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && movie.video_path && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative w-full max-w-4xl bg-gray-900 rounded-lg overflow-hidden">
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full z-10 transition"
            >
              ✕
            </button>
            <div className="relative bg-black aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={movie.video_path}
                title="Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
