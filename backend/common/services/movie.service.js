const prisma = require('../prisma.js');
const { AppError, ErrorList } = require('../errorlist/error.js');


const getAllMovies = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    
    const [movies, totalCount] = await prisma.$transaction([
        prisma.movies.findMany({
            where: { deleted_at: null },
            skip: skip,
            take: limit,
            orderBy: { created_at: 'desc' }
        }),
        prisma.movies.count({
            where: { deleted_at: null }
        })
    ]);
    
    return { data: movies, pagination: { currentPage: page, limit, totalItems: totalCount, totalPages: Math.ceil(totalCount / limit) } };
};


const getMovieById = async (id) => {
    const movie = await prisma.movies.findFirst({
        where: { 
            id: parseInt(id),
            deleted_at: null 
        }
    });
    
    if (!movie) {
        throw new AppError(ErrorList.MOVIE_NOT_FOUND);
    }
    return movie;
};

const createMovie = async (movieData) => {
    return await prisma.movies.create({
        data: movieData
    });
};


const updateMovie = async (id, movieData) => {
    await getMovieById(id); 

    return await prisma.movies.update({
        where: { id: parseInt(id) },
        data: movieData
    });
};


const deleteMovie = async (id) => {
    await getMovieById(id);
    return await prisma.movies.update({
        where: { id: parseInt(id) },
        data: {
            deleted_at: new Date()
        }
    });
};

module.exports = { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie};