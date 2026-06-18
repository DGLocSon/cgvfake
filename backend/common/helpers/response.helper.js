const statusCodes = require("./status-code.helper.js");

const responseSuccess = (data, message = "OK", statusCode = 200) => {
  return {
    status: "success",
    statusCode: statusCode,
    message: message,
    data: data,
  };
};

const responseErr = (
  message = "Internal Server Error",
  statusCode = statusCodes.INTERNAL_SERVER_ERROR,
  stack,
) => {
  return {
    status: "error",
    statusCode: statusCode,
    message: message,
    //stack: nơi hiển thị chi tiết của lỗi, bao gồm các đường dẫn đến lỗi, không có trong môi trường production chỉ hiển thị trong môi trường development
    stack: stack,
  };
};
module.exports={
  responseErr, responseSuccess
}
