import { motion } from 'motion/react';
import { Check, Info } from '@phosphor-icons/react';

export default function SeatMapModal({ seats, selectedSeats, onSeatToggle }) {
  const rows = 10;
  const cols = 15;
  const seatGrid = Array.from({ length: rows }, (_, i) => 
    Array.from({ length: cols }, (_, j) => ({
      id: `${String.fromCharCode(65 + i)}${j + 1}`,
      row: i,
      col: j,
    }))
  );

  const getSeatStatus = (seatId) => {
    if (selectedSeats.includes(seatId)) return 'selected';
    const seat = seats.find((s) => s.id === seatId);
    if (seat && seat.isBooked) return 'booked';
    return 'available';
  };

  const getSeatStyles = (status) => {
    if (status === 'selected')
      return 'bg-brand text-white border-brand shadow-lg shadow-brand/20';
    if (status === 'booked')
      return 'bg-white/5 text-white/10 border-white/5 cursor-not-allowed';
    return 'bg-white/10 text-white/40 border-white/10 hover:border-brand hover:text-brand cursor-pointer';
  };

  return (
    <div className="bg-surface-elevated/50 border border-white/5 rounded-[3rem] p-10 lg:p-16">
      {/* Screen */}
      <div className="relative mb-24 perspective-1000">
        <div className="w-full h-1 bg-brand/20 rounded-full blur-sm" />
        <div 
          className="w-[80%] mx-auto h-2 bg-gradient-to-b from-brand to-transparent rounded-[50%] opacity-50 blur-xl" 
          style={{ transform: 'rotateX(45deg)' }}
        />
        <div className="absolute top-8 left-1/2 -translate-x-1/2 text-center">
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.5em] mb-2">Màn Hình Chiếu</p>
          <div className="w-64 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
      </div>

      {/* Seat Grid */}
      <div className="flex flex-col items-center gap-4 mb-16 overflow-x-auto pb-4">
        {seatGrid.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-4 items-center min-w-max">
            {/* Row Label */}
            <div className="w-10 text-right">
              <span className="text-white/20 text-xs font-bold font-mono">
                {String.fromCharCode(65 + rowIdx)}
              </span>
            </div>

            {/* Seats */}
            <div className="flex gap-3">
              {row.map((seat) => {
                const status = getSeatStatus(seat.id);
                return (
                  <motion.button
                    key={seat.id}
                    whileHover={status !== 'booked' ? { y: -2, scale: 1.1 } : {}}
                    whileTap={status !== 'booked' ? { scale: 0.95 } : {}}
                    onClick={() => status !== 'booked' && onSeatToggle(seat.id)}
                    disabled={status === 'booked'}
                    className={`w-9 h-9 rounded-xl border text-[10px] font-bold font-mono transition-all flex items-center justify-center ${getSeatStyles(status)}`}
                  >
                    {status === 'selected' ? (
                      <Check size={16} weight="bold" />
                    ) : (
                      seat.id
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Row Label Right */}
            <div className="w-10 text-left">
              <span className="text-white/20 text-xs font-bold font-mono">
                {String.fromCharCode(65 + rowIdx)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap justify-center items-center gap-10 py-8 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-white/10 border border-white/10"></div>
          <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Ghế Trống</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-brand border border-brand shadow-lg shadow-brand/20"></div>
          <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Ghế Đang Chọn</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-lg bg-white/5 border border-white/5"></div>
          <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Ghế Đã Đặt</span>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-white/20">
        <Info size={16} weight="bold" />
        <p className="text-[10px] font-bold uppercase tracking-widest">Nhấp vào ghế để chọn hoặc hủy chọn</p>
      </div>
    </div>
  );
}
