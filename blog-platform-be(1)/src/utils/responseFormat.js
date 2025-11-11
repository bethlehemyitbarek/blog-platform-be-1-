class ApiResponse {
  constructor(
    data = null,
    message = "Success",
    statusCode = 200,
    status = "success"
  ) {
    this.status = status;
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.timestamp = new Date().toISOString();
  }

  static success(data, message = "Success", statusCode = 200) {
    return new ApiResponse(data, message, statusCode, "success");
  }

  static error(message = "Internal Server Error", statusCode = 500) {
    return new ApiResponse(null, message, statusCode, "error");
  }

  static created(data, message = "Resource created successfully") {
    return new ApiResponse(data, message, 201, "success");
  }

  static notFound(message = "Resource not found") {
    return new ApiResponse(null, message, 404, "error");
  }

  static badRequest(message = "Bad Request") {
    return new ApiResponse(null, message, 400, "error");
  }

  static unauthorized(message = "Unauthorized") {
    return new ApiResponse(null, message, 401, "error");
  }

  static forbidden(message = "Forbidden") {
    return new ApiResponse(null, message, 403, "error");
  }

  static conflict(message = "Conflict") {
    return new ApiResponse(null, message, 409, "error");
  }
}

const sendResponse = (res, apiResponse) => {
  return res.status(apiResponse.statusCode).json({
    status: apiResponse.status,
    statusCode: apiResponse.statusCode,
    message: apiResponse.message,
    data: apiResponse.data,
    timestamp: apiResponse.timestamp,
  });
};

module.exports = { ApiResponse, sendResponse };
