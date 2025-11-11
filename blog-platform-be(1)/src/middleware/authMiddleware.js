const jwt = require("jsonwebtoken");
const { ApiResponse, sendResponse } = require("../utils/responseFormat");

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return sendResponse(res, ApiResponse.unauthorized("Access token required"));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return sendResponse(
      res,
      ApiResponse.unauthorized("Invalid or expired token")
    );
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendResponse(
        res,
        ApiResponse.unauthorized("Authentication required")
      );
    }

    if (!roles.includes(req.user.role)) {
      return sendResponse(
        res,
        ApiResponse.forbidden("Insufficient permissions")
      );
    }

    next();
  };
};

module.exports = { authenticateToken, authorizeRoles };
