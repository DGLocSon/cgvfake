const ErrorList = {

    MISSING_PARAMETERS: {
        status: 400,
        code: 'MISSING_PARAMETERS',
        message: 'Vui lòng cung cấp đầy đủ các tham số bắt buộc.'
    },
    INVALID_INPUT: {
        status: 400,
        code: 'INVALID_INPUT',
        message: 'Dữ liệu đầu vào không hợp lệ.'
    },
    UNAUTHORIZED: {
        status: 401,
        code: 'UNAUTHORIZED',
        message: 'Bạn chưa đăng nhập hoặc token đã hết hạn.'
    },
    FORBIDDEN: {
        status: 403,
        code: 'FORBIDDEN',
        message: 'Bạn không có quyền thực hiện hành động này.'
    },
    USER_NOT_FOUND: {
        status: 404,
        code: 'USER_NOT_FOUND',
        message: 'Không tìm thấy thông tin người dùng.'
    },
    MOVIE_NOT_FOUND: {
        status: 404,
        code: 'MOVIE_NOT_FOUND',
        message: 'Không tìm thấy bộ phim này.'
    },
    ROOM_NOT_FOUND: {
        status: 404,
        code: 'ROOM_NOT_FOUND',
        message: 'Không tìm thấy phòng chiếu.'
    },
    SHOWTIME_NOT_FOUND: {
        status: 404,
        code: 'SHOWTIME_NOT_FOUND',
        message: 'Không tìm thấy suất chiếu này.'
    },
    ORDER_NOT_FOUND: {
        status: 404,
        code: 'ORDER_NOT_FOUND',
        message: 'Không tìm thấy đơn hàng.'
    },
    SEAT_ALREADY_BOOKED: {
        status: 409,
        code: 'SEAT_ALREADY_BOOKED',
        message: 'Ghế bạn chọn đã có người đặt, vui lòng chọn ghế khác.'
    },
    SHOWTIME_PASSED: {
        status: 409,
        code: 'SHOWTIME_PASSED',
        message: 'Suất chiếu này đã bắt đầu hoặc đã kết thúc, không thể đặt vé.'
    },
    PAYMENT_FAILED: {
        status: 409,
        code: 'PAYMENT_FAILED',
        message: 'Thanh toán thất bại, vui lòng thử lại.'
    },
    INTERNAL_SERVER_ERROR: {
        status: 500,
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Đã có lỗi xảy ra từ phía máy chủ, vui lòng thử lại sau.'
    },
    DATABASE_ERROR: {
        status: 500,
        code: 'DATABASE_ERROR',
        message: 'Lỗi truy vấn cơ sở dữ liệu.'
    },
    SEAT_NOT_FOUND: {
        status: 404,
        code: 'SEAT_NOT_FOUND',
        message: 'Không tìm thấy ghế này.'
    },
    ROOM_ALREADY_EXISTS: {
        status: 409,
        code: 'ROOM_ALREADY_EXISTS',
        message: 'Phòng chiếu đã tồn tại.'
    },

    SEAT_ALREADY_EXISTS: {
        status: 409,
        code: 'SEAT_ALREADY_EXISTS',
        message: 'Ghế đã tồn tại trong phòng này.'
    },
};

class AppError extends Error {
    constructor(errorType) {
        super(errorType.message);
        this.status = errorType.status;
        this.code = errorType.code;
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = { ErrorList, AppError };