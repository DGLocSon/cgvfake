const prisma = require('../common/prisma/prisma.js');
const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');
const getSeatMap = async (showtimeId) => {
    const showtime = await prisma.room_detail.findUnique({
        where: { id: parseInt(showtimeId) }
    });

    if (!showtime) {
        throw new BadRequestError(statusCodes.NOT_FOUND);
    }
    const allSeats = await prisma.seats.findMany({
        where: { room_id: showtime.room_id },
        orderBy: { seat_number: 'asc' }
    });

    const bookedOrders = await prisma.orders.findMany({
        where: {
            movie_id: showtime.movie_id,
            room_id: showtime.room_id,
            date: showtime.date,
            time: showtime.time,
            status: { in: ['completed', 'pending'] }
        },
        include: {
            order_seats: true
        }
    });

    const bookedSeatIds = [];
    bookedOrders.forEach(order => {
        order.order_seats.forEach(os => {
            bookedSeatIds.push(os.seat_id);
        });
    });

    const seatMap = allSeats.map(seat => ({
        id: seat.id,
        seat_number: seat.seat_number,
        isBooked: bookedSeatIds.includes(seat.id) || seat.status === 'booked'
    }));

    return {
        room_id: showtime.room_id,
        total_seats: allSeats.length,
        booked_seats: bookedSeatIds.length,
        seats: seatMap
    };
};

module.exports = { getSeatMap };