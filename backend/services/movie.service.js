const prisma = require('../common/prisma/prisma.js');
const { BadRequestError } = require('../common/helpers/exception.helper.js');
const { statusCodes } = require('../common/helpers/status-code.helper.js');

const getAllMovies = async (page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    
    const [movies, totalCount] = await prisma.$transaction([
        prisma.movies.findMany({
            where: { deleted_at: null },
            skip: skip,
            take: limit,
            orderBy: { created_at: 'desc' },
            include: {
                movie_genres: {
                    include: { genres: true }
                },
                movie_countries: {
                    include: { countries: true }
                }
            }
        }),
        prisma.movies.count({
            where: { deleted_at: null }
        })
    ]);

    // Format the response to make genres and countries easier to access
    const formattedMovies = movies.map(movie => ({
        ...movie,
        genres: movie.movie_genres.map(mg => mg.genres),
        countries: movie.movie_countries.map(mc => mc.countries)
    }));
    
    return { data: formattedMovies, pagination: { currentPage: page, limit, totalItems: totalCount, totalPages: Math.ceil(totalCount / limit) } };
};


const getMovieById = async (id) => {
    const movie = await prisma.movies.findFirst({
        where: { 
            id: parseInt(id),
            deleted_at: null 
        },
        include: {
            movie_genres: {
                include: { genres: true }
            },
            movie_countries: {
                include: { countries: true }
            },
            movie_actors: {
                include: { actors: true }
            }
        }
    });
    
    if (!movie) {
        throw new BadRequestError(statusCodes.NOT_FOUND);
    }

    // Format the response
    return {
        ...movie,
        genres: movie.movie_genres.map(mg => mg.genres),
        countries: movie.movie_countries.map(mc => mc.countries),
        actors: movie.movie_actors.map(ma => ma.actors)
    };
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

const getMoviesByGenre = async (genreId, page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    
    const [movies, totalCount] = await prisma.$transaction([
        prisma.movies.findMany({
            where: {
                deleted_at: null,
                movie_genres: {
                    some: {
                        genre_id: parseInt(genreId)
                    }
                }
            },
            skip: skip,
            take: limit,
            orderBy: { created_at: 'desc' },
            include: {
                movie_genres: {
                    include: { genres: true }
                },
                movie_countries: {
                    include: { countries: true }
                }
            }
        }),
        prisma.movies.count({
            where: {
                deleted_at: null,
                movie_genres: {
                    some: {
                        genre_id: parseInt(genreId)
                    }
                }
            }
        })
    ]);

    const formattedMovies = movies.map(movie => ({
        ...movie,
        genres: movie.movie_genres.map(mg => mg.genres),
        countries: movie.movie_countries.map(mc => mc.countries)
    }));
    
    return { data: formattedMovies, pagination: { currentPage: page, limit, totalItems: totalCount, totalPages: Math.ceil(totalCount / limit) } };
};

const getMoviesByCountry = async (countryId, page = 1, limit = 10) => {
    const skip = (page - 1) * limit;
    
    const [movies, totalCount] = await prisma.$transaction([
        prisma.movies.findMany({
            where: {
                deleted_at: null,
                movie_countries: {
                    some: {
                        country_id: parseInt(countryId)
                    }
                }
            },
            skip: skip,
            take: limit,
            orderBy: { created_at: 'desc' },
            include: {
                movie_genres: {
                    include: { genres: true }
                },
                movie_countries: {
                    include: { countries: true }
                }
            }
        }),
        prisma.movies.count({
            where: {
                deleted_at: null,
                movie_countries: {
                    some: {
                        country_id: parseInt(countryId)
                    }
                }
            }
        })
    ]);

    const formattedMovies = movies.map(movie => ({
        ...movie,
        genres: movie.movie_genres.map(mg => mg.genres),
        countries: movie.movie_countries.map(mc => mc.countries)
    }));
    
    return { data: formattedMovies, pagination: { currentPage: page, limit, totalItems: totalCount, totalPages: Math.ceil(totalCount / limit) } };
};

module.exports = { getAllMovies, getMovieById, createMovie, updateMovie, deleteMovie, getMoviesByGenre, getMoviesByCountry };