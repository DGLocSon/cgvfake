const prisma = require('../common/prisma/prisma.js');
const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');
const bookTickets = async (userId, showtimeId, seatIds, selectedServices = []) => {
  const showtime = await prisma.room_detail.findUnique({
    where: { id: parseInt(showtimeId) },
    include: { movies: true } 
  });

  if (!showtime) throw new BadRequestError(statusCodes.NOT_FOUND, 'Không tìm thấy suất chiếu');
  const existingBookings = await prisma.order_seats.findMany({
    where: {
      seat_id: { in: seatIds.map(id => parseInt(id)) },
      orders: {
        room_id: showtime.room_id,
        date: showtime.date,
        time: showtime.time,
        status: { in: ['completed', 'pending'] }
      }
    }
  });

  if (existingBookings.length > 0) {
    throw new BadRequestError(statusCodes.BAD_REQUEST, 'Ghế đã được đặt');
  }

  const ticketPrice = showtime.movies.ticket_price || 50000;
  let totalAmount = seatIds.length * ticketPrice;
  let validServices = [];

  if (selectedServices && selectedServices.length > 0) {
    for (const item of selectedServices) {
      const service = await prisma.services.findUnique({ where: { id: parseInt(item.serviceId) } });
      if (service) {
        totalAmount += (service.price * item.quantity);
        validServices.push({
          service_id: parseInt(item.serviceId),
          quantity: parseInt(item.quantity)
        });
      }
    }
  }

  const result = await prisma.$transaction(async (tx) => {
    
    const order = await tx.orders.create({
      data: {
        user_id: parseInt(userId),
        movie_id: showtime.movie_id,
        room_id: showtime.room_id,
        date: showtime.date,
        time: showtime.time,
        quantity: seatIds.length,
        total_amount: totalAmount,
        status: 'completed', // Tạm thời để completed, nếu có tích hợp VNPay/MoMo thì để 'pending'
        payment_memo: 'Thanh toán trực tuyến'
      }
    });

    const orderSeatsData = seatIds.map(seatId => ({
      order_id: order.id,
      seat_id: parseInt(seatId)
    }));
    await tx.order_seats.createMany({ data: orderSeatsData });
    if (validServices.length > 0) {
      const orderServicesData = validServices.map(s => ({
        order_id: order.id,
        service_id: s.service_id,
        quantity: s.quantity
      }));
      await tx.order_services.createMany({ data: orderServicesData });
    }
    const ticketsData = seatIds.map((_, index) => ({
      user_id: parseInt(userId),
      order_id: order.id,
      ticket_number: index + 1
    }));
    await tx.tickets.createMany({ data: ticketsData });

    return order;
  });

  return result;
};

const getBookingsByUser = async (userId) => {
  const orders = await prisma.orders.findMany({
    where: { user_id: parseInt(userId) },
    include: {
      movies: true,
      rooms: true,
      order_seats: {
        include: { seats: true }
      }
    },
    orderBy: { created_at: 'desc' }
  });

  return orders.map(order => {
    // Format date (YYYY-MM-DD)
    let dateStr = '';
    if (order.date) {
      const date = new Date(order.date);
      dateStr = date.toISOString().split('T')[0];
    }

    // Format time (HH:MM)
    let timeStr = '';
    if (order.time) {
      const timeDate = new Date(order.time);
      const hours = String(timeDate.getUTCHours()).padStart(2, '0');
      const minutes = String(timeDate.getUTCMinutes()).padStart(2, '0');
      timeStr = `${hours}:${minutes}`;
    }

    return {
      id: order.id,
      movie: order.movies,
      date: dateStr,
      time: timeStr,
      room: order.rooms?.name || 'Unknown',
      seats: order.order_seats?.map(os => os.seats?.seat_number || '?').join(', ') || '',
      price: Number(order.total_amount),
      status: order.status || 'pending'
    };
  });
};

module.exports = { bookTickets, getBookingsByUser };
