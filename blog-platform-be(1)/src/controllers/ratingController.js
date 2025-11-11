const RatingService = require("../services/ratingService");
const { sendResponse, ApiResponse } = require("../utils/responseFormat");

class RatingController {
  constructor() {
    this.ratingService = new RatingService();
  }

  rateBlog = async (req, res) => {
    try {
      const ratingData = { ...req.body, userId: req.user.userId };
      const result = await this.ratingService.rateBlog(ratingData);
      sendResponse(res, result);
    } catch (error) {
      const statusCode = error.message.includes("not found") ? 404 : 400;
      sendResponse(res, ApiResponse.error(error.message, statusCode));
    }
  };

  getBlogRating = async (req, res) => {
    try {
      const blogId = parseInt(req.params.blogId);
      const result = await this.ratingService.getBlogRating(blogId);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 404));
    }
  };

  getUserRating = async (req, res) => {
    try {
      const blogId = parseInt(req.params.blogId);
      const userId = req.user.userId;

      const result = await this.ratingService.getUserRating(blogId, userId);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 404));
    }
  };
}

module.exports = RatingController;
