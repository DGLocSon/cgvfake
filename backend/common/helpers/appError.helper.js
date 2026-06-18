const { responseErr } = require("./response.helper.js");
const jwt =  require("jsonwebtoken");
const statusCodes = require("./status-code.helper.js");
const appError = (err, req, res, next) => {
  console.log("Lỗi ở middleware đặc biệt xử lý lỗi:", err);

  // console.log("app err", {
  //   message: err.message,
  //   statusCode: err.statusCode,
  //   stack: err.stack,
  // });

  //lỗi do token không hợp lệ
  if (err instanceof jwt.JsonWebTokenError) {
    //class JwtError là bắt tất cả các lỗi liên quan đến jwt, bao gồm tất cả các lỗi liên quan token
    err.statusCode = statusCodes.UNAUTHORIZED; //401: fe sẽ xóa token và yêu cầu đăng nhập lại
  }

  //lỗi do token hết hạn
  if (err instanceof jwt.TokenExpiredError) {
    //class tokenExpiredError chỉ bắt lỗi liên quan đến token hết hạn
    err.statusCode = statusCodes.FORBIDDEN; //403: fe sẽ refresh token
  }

  const response = responseErr(err?.message, err?.statusCode, err?.stack);

  res.status(response.statusCode).json(response);
};
module.exports={appError};