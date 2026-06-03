import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Ticket, CreditCard } from 'lucide-react';
import { seatAPI, bookingAPI } from '../services/api';
import SeatMapModal from '../components/SeatMapModal';

export default function BookingPage() {
  const { showtimeId } = useParams();
  const navigate = useNavigate();
  const [seats, setSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(true);

  const SEAT_PRICE = 100000;
  const totalPrice = selectedSeats.length * SEAT_PRICE; 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const user = localStorage.getItem('user');
        if (!user) {
          navigate('/login');
          return;
        }

        const seatsRes = await seatAPI.getSeatMap(showtimeId);
        const seatsData = Array.isArray(seatsRes.data) ? seatsRes.data : [];
        setSeats(seatsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [showtimeId, navigate]);

  const handleSeatToggle = (seatId) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((id) => id !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const handleConfirmBooking = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user'));
      const bookingData = {
        userId: user.id,
        showtimeId: showtimeId,
        seatIds: selectedSeats,
        totalPrice: totalPrice,
      };

      await bookingAPI.createBooking(bookingData);
      alert('Đặt vé thành công!');
      navigate('/');
    } catch (error) {
      console.error('Error booking seats:', error);
      alert('Lỗi khi đặt vé');
    }
  };

  if (loading) {
    return (
      <div className="bg-gray-900 min-h-screen flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-16 h-16 border-4 border-red-600 border-t-white rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-red-600 hover:text-red-500 transition"
          >
            <ArrowLeft size={24} />
            Quay Lại
          </button>
          <h1 className="text-3xl font-bold text-white">Chọn Ghế</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Seat Map */}
          <div className="lg:col-span-2">
            <SeatMapModal
              seats={seats}
              selectedSeats={selectedSeats}
              onSeatToggle={handleSeatToggle}
              showtimeId={showtimeId}
            />
          </div>

          {/* Summary */}
          <div className="bg-gray-800 rounded-lg p-6 h-fit sticky top-20">
            <h2 className="text-2xl font-bold text-white mb-6">Tóm Tắt Đơn</h2>

            {/* Booking Info */}
            <div className="mb-6 pb-6 border-b border-gray-700">
              <div className="flex justify-between mb-3">
                <span className="text-gray-400">Phim</span>
                <span className="text-white font-semibold">Phim Chiếu</span>
              </div>
              <div className="flex justify-between mb-3">
                <span className="text-gray-400">Suất Chiếu</span>
                <span className="text-white font-semibold">14:30</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Rạp</span>
                <span className="text-white font-semibold">Rạp 1</span>
              </div>
            </div>

            {/* Selected Seats */}
            {selectedSeats.length > 0 && (
              <div className="mb-6 pb-6 border-b border-gray-700">
                <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                  <Ticket size={20} />
                  Ghế Đã Chọn
                </h3>
                <div className="bg-gray-700 rounded p-3 mb-3">
                  <p className="text-white">
                    {selectedSeats.map((id) => `${id}`).join(', ')}
                  </p>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Số Ghế</span>
                  <span className="text-white">{selectedSeats.length} ghế</span>
                </div>
              </div>
            )}

            {/* Price Breakdown */}
            <div className="mb-6 pb-6 border-b border-gray-700">
              <div className="flex justify-between mb-3">
                <span className="text-gray-400">
                  Giá Vé ({selectedSeats.length} × {(SEAT_PRICE / 1000).toFixed(0)}k)
                </span>
                <span className="text-white font-semibold">
                  {(totalPrice / 1000).toFixed(0)}k VND
                </span>
              </div>
            </div>

            {/* Total */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xl font-bold text-white">Tổng Tiền</span>
                <span className="text-2xl font-bold text-red-500">
                  {(totalPrice / 1000).toFixed(0)}k VND
                </span>
              </div>
            </div>

            {/* Buttons */}
            <button
              onClick={handleConfirmBooking}
              disabled={selectedSeats.length === 0}
              className={`w-full py-3 rounded-lg font-bold transition flex items-center justify-center gap-2 ${
                selectedSeats.length > 0
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            >
              <CreditCard size={20} />
              Thanh Toán
            </button>

            <p className="text-gray-400 text-xs text-center mt-4">
              {selectedSeats.length === 0
                ? 'Vui lòng chọn ít nhất 1 ghế'
                : `Bạn đã chọn ${selectedSeats.length} ghế`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
