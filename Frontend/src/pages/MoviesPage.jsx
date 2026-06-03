import { useEffect, useState } from 'react';
import { movieAPI, genreAPI, countryAPI } from '../services/api';
import MovieList from '../components/MovieList';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [genres, setGenres] = useState([]);
  const [countries, setCountries] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);

  // Fetch all initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch movies, genres, and countries in parallel
        const [moviesRes, genresRes, countriesRes] = await Promise.all([
          movieAPI.getAllMovies(),
          genreAPI.getAllGenres(),
          countryAPI.getAllCountries()
        ]);
        
        // All APIs return { data: [...] } format
        const movieData = moviesRes.data?.data || [];
        const genresData = genresRes.data?.data || [];
        const countriesData = countriesRes.data?.data || [];
        
        setMovies(movieData);
        setFilteredMovies(movieData);
        setGenres(genresData);
        setCountries(countriesData);
      } catch (error) {
        console.error('Error fetching data:', error);
        setMovies([]);
        setFilteredMovies([]);
        setGenres([]);
        setCountries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Apply filters whenever selection changes
  useEffect(() => {
    let filtered = movies;

    if (selectedGenre) {
      filtered = filtered.filter(movie => 
        movie.genres && movie.genres.some(g => g.id === selectedGenre)
      );
    }

    if (selectedCountry) {
      filtered = filtered.filter(movie => 
        movie.countries && movie.countries.some(c => c.id === selectedCountry)
      );
    }

    setFilteredMovies(filtered);
  }, [selectedGenre, selectedCountry, movies]);

  const handleGenreChange = (genreId) => {
    setSelectedGenre(selectedGenre === genreId ? null : genreId);
  };

  const handleCountryChange = (countryId) => {
    setSelectedCountry(selectedCountry === countryId ? null : countryId);
  };

  const clearFilters = () => {
    setSelectedGenre(null);
    setSelectedCountry(null);
  };

  return (
    <div className="bg-gray-900 min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-4">
            Tất Cả Phim
          </h1>
          <p className="text-gray-400">
            Khám phá bộ sưu tập phim đa dạng của chúng tôi
          </p>
        </div>

        {/* Filters Section */}
        <div className="mb-8 space-y-4">
          {/* Genre Filters */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Thể Loại</h3>
            <div className="flex flex-wrap gap-2">
              {genres.map((genre) => (
                <button
                  key={genre.id}
                  onClick={() => handleGenreChange(genre.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    selectedGenre === genre.id
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>

          {/* Country Filters */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Quốc Gia</h3>
            <div className="flex flex-wrap gap-2">
              {countries.map((country) => (
                <button
                  key={country.id}
                  onClick={() => handleCountryChange(country.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    selectedCountry === country.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  {country.name}
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters Button */}
          {(selectedGenre || selectedCountry) && (
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition"
            >
              Xóa Bộ Lọc
            </button>
          )}
        </div>

        {/* Movies Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin">
              <div className="w-12 h-12 border-4 border-red-600 border-t-white rounded-full"></div>
            </div>
          </div>
        ) : filteredMovies.length > 0 ? (
          <>
            <p className="text-gray-400 mb-4">
              Tìm thấy {filteredMovies.length} phim
            </p>
            <MovieList movies={filteredMovies} />
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 text-xl">Không có phim nào phù hợp với bộ lọc</p>
          </div>
        )}
      </div>
    </div>
  );
}
