const LikeService = require("../services/likeService");
const { sendResponse, ApiResponse } = require("../utils/responseFormat");

class LikeController {
  constructor() {
    this.likeService = new LikeService();
  }

  likeBlog = async (req, res) => {
    try {
      const blogId = parseInt(req.params.blogId);
      const userId = req.user.userId;

      const result = await this.likeService.likeBlog(blogId, userId);
      sendResponse(res, result);
    } catch (error) {
      const statusCode = error.message.includes("not found") ? 404 : 400;
      sendResponse(res, ApiResponse.error(error.message, statusCode));
    }
  };

  unlikeBlog = async (req, res) => {
    try {
      const blogId = parseInt(req.params.blogId);
      const userId = req.user.userId;

      const result = await this.likeService.unlikeBlog(blogId, userId);
      sendResponse(res, result);
    } catch (error) {
      const statusCode = error.message.includes("not found") ? 404 : 400;
      sendResponse(res, ApiResponse.error(error.message, statusCode));
    }
  };

  getLikeCount = async (req, res) => {
    try {
      const blogId = parseInt(req.params.blogId);
      const result = await this.likeService.getLikeCount(blogId);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 404));
    }
  };

  checkUserLike = async (req, res) => {
    try {
      const blogId = parseInt(req.params.blogId);
      const userId = req.user.userId;
      console.log("reached", blogId, userId);

      const result = await this.likeService.checkUserLike(blogId, userId);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 404));
    }
  };
}

module.exports = LikeController;
