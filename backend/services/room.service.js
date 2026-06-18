const prisma = require('../common/prisma/prisma.js');
const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');
const getAllRooms = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;

    const [rooms, totalCount] = await prisma.$transaction([
        prisma.rooms.findMany({
            skip,
            take: limit,
            orderBy: {
                created_at: 'desc'
            }
        }),
        prisma.rooms.count()
    ]);

    return {
        data: rooms,
        pagination: {
            currentPage: page,
            limit,
            totalItems: totalCount,
            totalPages: Math.ceil(totalCount / limit)
        }
    };
};

const getRoomById = async (id) => {
    const room = await prisma.rooms.findUnique({
        where: {
            id: parseInt(id)
        },
        include: {
            seats: true
        }
    });

    if (!room) {
        throw new BadRequestError(statusCodes.NOT_FOUND);
    }

    return room;
};

const createRoom = async (roomData) => {
    const room = await prisma.rooms.create({
        data: roomData
    });

    const seats = [];

    for (let row = 65; row <= 69; row++) {
        for (let seat = 1; seat <= 10; seat++) {
            seats.push({
                room_id: room.id,
                seat_number: `${String.fromCharCode(row)}${String(seat).padStart(2, '0')}`
            });
        }
    }

    await prisma.seats.createMany({
        data: seats
    });

    return room;
};

const updateRoom = async (id, roomData) => {
    await getRoomById(id);

    return await prisma.rooms.update({
        where: {
            id: parseInt(id)
        },
        data: roomData
    });
};

const deleteRoom = async (id) => {
    await getRoomById(id);

    return await prisma.rooms.delete({
        where: {
            id: parseInt(id)
        }
    });
};

module.exports = {
    getAllRooms,
    getRoomById,
    createRoom,
    updateRoom,
    deleteRoom
};