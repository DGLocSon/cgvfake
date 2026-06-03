import { useState } from 'react';

export default function SeatMapModal({ seats, selectedSeats, onSeatToggle }) {
  const [hoveredSeat, setHoveredSeat] = useState(null);

  // Create seat grid (typically 10 rows x 15 cols)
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

  const getSeatColor = (status) => {
    if (status === 'selected')
      return 'bg-green-500 hover:bg-green-600 cursor-pointer';
    if (status === 'booked')
      return 'bg-gray-600 cursor-not-allowed opacity-50';
    return 'bg-gray-400 hover:bg-yellow-400 cursor-pointer';
  };

  return (
    <div className="bg-gray-800 rounded-lg p-8">
      {/* Screen */}
      <div className="mb-12">
        <div className="bg-gradient-to-b from-transparent to-red-600 h-16 rounded-full flex items-center justify-center">
          <p className="text-white font-bold text-lg">MÀN CHIẾU</p>
        </div>
      </div>

      {/* Seat Grid */}
      <div className="flex flex-col items-center gap-2 mb-8">
        {seatGrid.map((row, rowIdx) => (
          <div key={rowIdx} className="flex gap-2 items-center">
            {/* Row Label */}
            <div className="w-8 text-right">
              <span className="text-gray-400 text-sm font-semibold">
                {String.fromCharCode(65 + rowIdx)}
              </span>
            </div>

            {/* Seats */}
            <div className="flex gap-2">
              {row.map((seat) => {
                const status = getSeatStatus(seat.id);
                return (
                  <button
                    key={seat.id}
                    onClick={() =>
                      status !== 'booked' && onSeatToggle(seat.id)
                    }
                    onMouseEnter={() => setHoveredSeat(seat.id)}
                    onMouseLeave={() => setHoveredSeat(null)}
                    disabled={status === 'booked'}
                    className={`w-8 h-8 rounded transition ${getSeatColor(
                      status
                    )} flex items-center justify-center text-xs font-bold ${
                      hoveredSeat === seat.id ? 'ring-2 ring-white' : ''
                    }`}
                    title={seat.id}
                  >
                    {status === 'selected' && (
                      <svg className="w-4 h-4" fill="white" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="bg-gray-700 rounded-lg p-4">
        <div className="grid grid-cols-3 gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-400 rounded"></div>
            <span className="text-gray-300 text-sm">Ghế Trống</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-500 rounded"></div>
            <span className="text-gray-300 text-sm">Ghế Được Chọn</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gray-600 rounded opacity-50"></div>
            <span className="text-gray-300 text-sm">Ghế Đã Đặt</span>
          </div>
        </div>
      </div>
    </div>
  );
}
