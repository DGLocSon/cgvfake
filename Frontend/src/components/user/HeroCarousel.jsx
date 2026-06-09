import { useState, useEffect, useCallback } from 'react';
import { CaretLeft, CaretRight, Play, Ticket } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'motion/react';

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'Deadpool & Wolverine',
      subtitle: 'Marvel Studios Presents',
      image: '/src/assets/img/Deadpool & Wolverine.jpg',
      description: 'The Merc with a Mouth and Logan team up for an R-rated adventure across the multiverse.',
      tags: ['Action', 'Comedy', 'Sci-Fi'],
    },
    {
      id: 2,
      title: 'Dune: Part Two',
      subtitle: 'Warner Bros. Pictures',
      image: '/src/assets/img/Dune Part Two.jpg',
      description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators.',
      tags: ['Adventure', 'Drama', 'Sci-Fi'],
    },
    {
      id: 3,
      title: 'Inside Out 2',
      subtitle: 'Disney / Pixar',
      image: '/src/assets/img/Inside Out 2.jpg',
      description: 'Joy, Sadness, Anger, Fear and Disgust find themselves joined by a new emotion: Anxiety.',
      tags: ['Animation', 'Comedy', 'Family'],
    },
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <div className="relative w-full h-[85vh] min-h-[600px] overflow-hidden group">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {/* Background Image with Zoom Effect */}
          <motion.div 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "linear" }}
            className="absolute inset-0"
          >
            <img
              src={slides[currentSlide].image}
              alt={slides[currentSlide].title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {/* Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="max-w-2xl"
              >
                <span className="inline-block text-brand font-bold tracking-[0.2em] uppercase text-xs mb-4">
                  {slides[currentSlide].subtitle}
                </span>
                <h1 className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                  {slides[currentSlide].title}
                </h1>
                <div className="flex gap-3 mb-6">
                  {slides[currentSlide].tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-medium text-white/80 border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-lg text-white/60 mb-10 leading-relaxed max-w-lg">
                  {slides[currentSlide].description}
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="px-8 py-4 bg-brand text-white font-bold rounded-full hover:bg-brand-dark transition-all shadow-xl shadow-brand/20 active:scale-95 flex items-center gap-2">
                    <Ticket size={20} weight="fill" />
                    ĐẶT VÉ NGAY
                  </button>
                  <button className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/10 flex items-center gap-2">
                    <Play size={20} weight="fill" />
                    XEM TRAILER
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-12 right-12 flex items-center gap-4 z-20">
        <button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-surface transition-all active:scale-90"
        >
          <CaretLeft size={24} weight="bold" />
        </button>
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-1.5 transition-all duration-500 rounded-full ${
                idx === currentSlide ? 'bg-brand w-12' : 'bg-white/20 w-3 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
        <button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-surface transition-all active:scale-90"
        >
          <CaretRight size={24} weight="bold" />
        </button>
      </div>

      {/* Hero Fade-Out */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent pointer-events-none" />
    </div>
  );
}