import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

// Movie API
export const movieAPI = {
  getAllMovies: () => api.get('/movies'),
  getMovieById: (id) => api.get(`/movies/${id}`),
  getMoviesByGenre: (genreId, page = 1, limit = 10) => api.get(`/movies/genre/${genreId}?page=${page}&limit=${limit}`),
  getMoviesByCountry: (countryId, page = 1, limit = 10) => api.get(`/movies/country/${countryId}?page=${page}&limit=${limit}`),
  createMovie: (movieData) => api.post('/movies', movieData),
  updateMovie: (id, movieData) => api.put(`/movies/${id}`, movieData),
  deleteMovie: (id) => api.delete(`/movies/${id}`),
};

// Showtime API
export const showtimeAPI = {
  getShowtimesByMovie: (movieId) => api.get(`/showtimes/movie/${movieId}`),
  createShowtime: (showtimeData) => api.post('/showtimes', showtimeData),
};

// Seat API
export const seatAPI = {
  getSeatMap: (showtimeId) => api.get(`/seats/showtime/${showtimeId}`),
};

// Booking API
export const bookingAPI = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  getMyBookings: () => api.get('/bookings/my'),
};

// Room API
export const roomAPI = {
  getAllRooms: () => api.get('/rooms'),
  getRoomById: (id) => api.get(`/rooms/${id}`),
  createRoom: (roomData) => api.post('/rooms', roomData),
  updateRoom: (id, roomData) => api.put(`/rooms/${id}`, roomData),
  deleteRoom: (id) => api.delete(`/rooms/${id}`),
};

// Genre API
export const genreAPI = {
  getAllGenres: () => api.get('/genres'),
};

// Country API
export const countryAPI = {
  getAllCountries: () => api.get('/countries'),
};

export default api;

