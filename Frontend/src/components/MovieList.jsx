import { Link } from 'react-router-dom';
import { Play, DollarSign } from 'lucide-react';

export default function MovieList({ movies }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <Link
          key={movie.id}
          to={`/movie/${movie.id}`}
          className="group bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition duration-300 shadow-lg"
        >
          {/* Movie Poster */}
          <div className="relative overflow-hidden bg-gray-700 aspect-[3/4]">
            <img
              src={`http://localhost:3000/${movie.thumbnail}`}
              alt={movie.title}
              className="w-full h-full object-cover group-hover:brightness-75 transition"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x400?text=' + movie.title;
              }}
            />

            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                <Play size={32} className="text-white fill-white" />
              </div>
            </div>

            {/* Year Badge */}
            <div className="absolute top-2 right-2 bg-black bg-opacity-70 rounded-full px-3 py-1 flex items-center gap-1">
              <span className="text-white text-sm font-bold">{movie.release_year}</span>
            </div>

            {/* Status Badge */}
            <div className="absolute top-2 left-2 bg-red-600 px-3 py-1 rounded text-white text-xs font-bold">
              {movie.status === 'no_n_th_nh' ? '🎬 Đang Chiếu' : movie.status}
            </div>
          </div>

          {/* Movie Info */}
          <div className="p-4">
            <h3 className="text-white font-bold text-sm line-clamp-2 mb-2">
              {movie.title}
            </h3>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {movie.genres.map((genre) => (
                  <span
                    key={genre.id}
                    className="inline-block bg-red-600 text-white text-xs px-2 py-1 rounded"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            {/* Countries */}
            {movie.countries && movie.countries.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {movie.countries.map((country) => (
                  <span
                    key={country.id}
                    className="inline-block bg-blue-600 text-white text-xs px-2 py-1 rounded"
                  >
                    {country.name}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span>{movie.duration}</span>
              <span>{movie.language}</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-1 text-yellow-400 text-sm font-bold mb-3">
              <DollarSign size={14} />
              <span>{movie.ticket_price} VND</span>
            </div>

            {/* Book Button */}
            <div className="border-t border-gray-700 pt-3">
              <button className="w-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold py-2 rounded transition">
                Đặt Vé Ngay
              </button>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
