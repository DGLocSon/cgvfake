import { useEffect, useState, useMemo } from 'react';
import { movieAPI, genreAPI, countryAPI } from '../../services/api';
import MovieList from '../../components/user/MovieList';
import { Funnel, X, MagnifyingGlass, Info } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'motion/react';

export default function MoviesPage() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [genres, setGenres] = useState([]);
  const [countries, setCountries] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moviesRes, genresRes, countriesRes] = await Promise.all([
          movieAPI.getAllMovies(),
          genreAPI.getAllGenres(),
          countryAPI.getAllCountries()
        ]);
        
        const movieData = moviesRes.data?.data || [];
        const genresData = genresRes.data?.data || [];
        const countriesData = countriesRes.data?.data || [];
        
        setMovies(movieData);
        setGenres(genresData);
        setCountries(countriesData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredMovies = useMemo(() => {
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

    if (searchQuery) {
      filtered = filtered.filter(movie => 
        movie.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [selectedGenre, selectedCountry, searchQuery, movies]);

  const handleGenreChange = (genreId) => {
    setSelectedGenre(selectedGenre === genreId ? null : genreId);
  };

  const handleCountryChange = (countryId) => {
    setSelectedCountry(selectedCountry === countryId ? null : countryId);
  };

  const clearFilters = () => {
    setSelectedGenre(null);
    setSelectedCountry(null);
    setSearchQuery('');
  };

  return (
    <div className="bg-surface min-h-screen py-24">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-brand font-bold tracking-widest uppercase text-xs mb-3 block">Thư viện điện ảnh</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              Khám Phá <span className="text-white/40">Tất Cả Phim</span>
            </h1>
            <p className="text-white/40 mt-4 text-lg">Tìm kiếm và lọc phim theo sở thích của bạn.</p>
          </div>
          
          {/* Search Bar */}
          <div className="relative w-full md:w-96 group">
            <MagnifyingGlass size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-brand transition-colors" />
            <input
              type="text"
              placeholder="Tìm kiếm tên phim..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white focus:border-brand focus:ring-1 focus:ring-brand outline-none transition-all"
            />
          </div>
        </div>

        {/* Filters Section */}
        <div className="mb-16 space-y-8 bg-surface-elevated/50 border border-white/5 rounded-[2.5rem] p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-2">
            <Funnel size={20} weight="bold" className="text-brand" />
            <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white">Bộ lọc tìm kiếm</h3>
            {(selectedGenre || selectedCountry || searchQuery) && (
              <button 
                onClick={clearFilters}
                className="ml-auto text-xs font-bold text-brand hover:text-brand-dark transition-colors flex items-center gap-1"
              >
                <X size={14} weight="bold" />
                XÓA TẤT CẢ
              </button>
            )}
          </div>

          <div className="space-y-6">
            {/* Genre Filters */}
            <div>
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Thể Loại</p>
              <div className="flex flex-wrap gap-2">
                {genres.map((genre) => (
                  <button
                    key={genre.id}
                    onClick={() => handleGenreChange(genre.id)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                      selectedGenre === genre.id
                        ? 'bg-brand border-brand text-white shadow-lg shadow-brand/20'
                        : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {genre.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Country Filters */}
            <div>
              <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-4">Quốc Gia</p>
              <div className="flex flex-wrap gap-2">
                {countries.map((country) => (
                  <button
                    key={country.id}
                    onClick={() => handleCountryChange(country.id)}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all border ${
                      selectedCountry === country.id
                        ? 'bg-brand border-brand text-white shadow-lg shadow-brand/20'
                        : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {country.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="aspect-[2/3] rounded-[2rem] bg-white/5 animate-pulse" />
              ))}
            </motion.div>
          ) : filteredMovies.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <MovieList movies={filteredMovies} />
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="py-24 text-center rounded-[3rem] border border-dashed border-white/10"
            >
              <Info size={64} weight="duotone" className="mx-auto text-white/20 mb-6" />
              <h3 className="text-xl font-bold text-white mb-2">Không tìm thấy kết quả</h3>
              <p className="text-white/40 mb-8">Hãy thử thay đổi bộ lọc hoặc từ khóa tìm kiếm của bạn.</p>
              <button
                onClick={clearFilters}
                className="px-8 py-3 bg-white text-surface font-bold rounded-full hover:bg-brand hover:text-white transition-all"
              >
                Xóa tất cả bộ lọc
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}