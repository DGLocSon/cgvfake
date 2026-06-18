const prisma = require('../common/prisma/prisma.js');
const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');

const getShowtimesByMovie = async (movieId) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const showtimes = await prisma.room_detail.findMany({
        where: {
            movie_id: parseInt(movieId),
            date: {
                gte: today // Chỉ lấy các suất chiếu từ ngày hôm nay trở đi
            }
        },
        include: {
            rooms: true
        },
        orderBy: [
            { date: 'asc' },
            { time: 'asc' }
        ]
    });

    if (!showtimes || showtimes.length === 0) {
        return [];
    }


    const groupedShowtimes = showtimes.reduce((acc, curr) => {
        const dateKey = curr.date.toISOString().split('T')[0];
        
        if (!acc[dateKey]) {
            acc[dateKey] = [];
        }
        const timeString = curr.time.toISOString().substring(11, 16);

        acc[dateKey].push({
            showtimeId: curr.id,
            time: timeString,
            roomId: curr.room_id,
            roomName: curr.rooms.name
        });

        return acc;
    }, {});

    return groupedShowtimes;
};
const createShowtime = async (data) => {
    const { movie_id, room_id, date, time } = data;
    const timeAsDate = new Date(`1970-01-01T${time}Z`);
    const dateAsDate = new Date(date);

    const existingShowtime = await prisma.room_detail.findFirst({
        where: {
            room_id: parseInt(room_id),
            date: dateAsDate,
            time: timeAsDate
        }
    });

    if (existingShowtime) {
        throw new BadRequestError(statusCodes.CONFLICT,{ 
            message: 'Phòng chiếu này đã có lịch vào khung giờ trên.' 
        });
    }

    return await prisma.room_detail.create({
        data: {
            movie_id: parseInt(movie_id),
            room_id: parseInt(room_id),
            date: dateAsDate,
            time: timeAsDate
        }
    });
};

module.exports = { getShowtimesByMovie, createShowtime };