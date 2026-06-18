const statusCodes = require("./status-code.helper.js");

// Bad request (400)
class BadRequestError extends Error {
  constructor(message = "Bad Request Error") {
    super(message);
    this.statusCode = statusCodes.BAD_REQUEST;
    this.name = "BadRequestError";
  }
}

// Unauthorized (401)
class UnauthorizedError extends Error {
  constructor(message = "Unauthorized Error") {
    super(message);
    this.statusCode = statusCodes.UNAUTHORIZED;
    this.name = "UnauthorizedError";
  }
}

// Forbidden (403)
class ForbiddenError extends Error {
  constructor(message = "Forbidden Error") {
    super(message);
    this.statusCode = statusCodes.FORBIDDEN;
    this.name = "ForbiddenError";
  }
}

// Not Found (404)
class NotFoundError extends Error {
  constructor(message = "Not Found Error") {
    super(message);
    this.statusCode = statusCodes.NOT_FOUND;
    this.name = "NotFoundError";
  }
}

// Internal Server Error (500)
class InternalServerError extends Error {
  constructor(message = "Internal Server Error") {
    super(message);
    this.statusCode = statusCodes.INTERNAL_SERVER_ERROR;
    this.name = "InternalServerError";
  }
}

// Xuất các class để sử dụng ở file khác
module.exports = {
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  InternalServerError
};