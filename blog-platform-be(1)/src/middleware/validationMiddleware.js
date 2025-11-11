const { ApiResponse, sendResponse } = require("../utils/responseFormat");

const validateRequest = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");
      return sendResponse(res, ApiResponse.badRequest(errorMessage));
    }

    // Replace req.body with validated value
    req.body = value;
    next();
  };
};

module.exports = validateRequest;
