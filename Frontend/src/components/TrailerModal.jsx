import { X, Play } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'motion/react';

export default function TrailerModal({ isOpen, onClose, trailer }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 backdrop-blur-xl flex items-center justify-center z-[100] p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-5xl bg-surface-elevated rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-md hover:bg-brand text-white rounded-2xl z-10 transition-all active:scale-90 flex items-center justify-center border border-white/10 shadow-lg"
            >
              <X size={24} weight="bold" />
            </button>

            {/* Video Container */}
            <div className="relative bg-black aspect-video">
              {trailer ? (
                <iframe
                  width="100%"
                  height="100%"
                  src={trailer.includes('youtube.com') ? trailer : `https://www.youtube.com/embed/${trailer}`}
                  title="Trailer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Play size={40} weight="fill" className="text-white/20" />
                    </div>
                    <p className="text-white/40 font-bold uppercase tracking-widest text-xs">Trailer không có sẵn</p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Info */}
            <div className="p-8 bg-surface-elevated/50 backdrop-blur-md border-t border-white/5 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] mb-1">Đang phát</p>
                <h3 className="text-lg font-display font-bold text-white tracking-tight">Trailer Phim</h3>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand/20 border border-brand/30">
                <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                <span className="text-brand text-[10px] font-bold uppercase tracking-widest">Live Preview</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
