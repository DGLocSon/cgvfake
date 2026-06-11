import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { movieAPI } from '../../services/api';
import MovieList from '../../components/user/MovieList';
import HeroCarousel from '../../components/user/HeroCarousel';
import Promotions from '../../components/user/Promotions';
import QuickBooking from '../../components/user/QuickBooking';
import { ArrowRight, Monitor, GameController, VideoCamera } from '@phosphor-icons/react';
import { motion } from 'motion/react';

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
    <div className="bg-surface overflow-hidden">
      {/* Hero Section */}
      <HeroCarousel />

      {/* Quick Booking Section */}
      <QuickBooking />

      {/* Promotions Section */}
      <Promotions />

      {/* Now Playing Section */}
      <section className="container mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-brand font-bold tracking-widest uppercase text-xs mb-3 block">Phim đang chiếu</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
              Trải Nghiệm <span className="text-white/40">Điện Ảnh</span>
            </h2>
            <p className="text-white/40 mt-4 text-lg">Khám phá những bộ phim bom tấn mới nhất đang có mặt tại rạp.</p>
          </div>
          <Link
            to="/movies"
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 hover:bg-white hover:text-surface transition-all font-bold group"
          >
            XEM TẤT CẢ
            <ArrowRight size={20} weight="bold" className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-[2/3] rounded-[2rem] bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <MovieList movies={movies.slice(0, 8)} />
        )}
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
      description: 'Màn hình cực khổ cùng âm thanh vòm sống động',
      icon: Monitor,
      color: 'from-emerald-500/20 to-emerald-500/0',
    },
    {
      title: '4DX',
      description: 'Trải nghiệm đa giác quan với chuyển động và hiệu ứng',
      icon: GameController,
      color: 'from-brand-500/20 to-brand-500/0',
    },
    {
      title: 'IMAX',
      description: 'Hình ảnh sắc nét tuyệt vời trên màn hình khổng lồ',
      icon: VideoCamera,
      color: 'from-blue-500/20 to-blue-500/0',
    },
  ];

  return (
    <section className="py-24 border-t border-white/5 bg-surface-elevated/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Định Dạng Chiếu Độc Quyền
          </h2>
          <p className="text-white/40">Nâng tầm trải nghiệm điện ảnh của bạn với những công nghệ trình chiếu hàng đầu thế giới.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {formats.map((format, index) => (
            <motion.div
              key={format.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group overflow-hidden rounded-[2.5rem] p-10 border border-white/5 bg-gradient-to-b ${format.color} hover:border-white/10 transition-all`}
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                <format.icon size={32} weight="duotone" className="text-white" />
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">{format.title}</h3>
              <p className="text-white/40 leading-relaxed mb-8">{format.description}</p>
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:text-brand transition-colors">
                TÌM HIỂU THÊM
                <ArrowRight size={14} weight="bold" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}