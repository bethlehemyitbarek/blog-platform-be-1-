const CommentService = require("../services/commentService");
const { sendResponse, ApiResponse } = require("../utils/responseFormat");

class CommentController {
  constructor() {
    this.commentService = new CommentService();
  }

  createComment = async (req, res) => {
    try {
      const commentData = { ...req.body, userId: req.user.userId };
      const result = await this.commentService.createComment(commentData);
      sendResponse(res, result);
    } catch (error) {
      const statusCode = error.message.includes("not found") ? 404 : 400;
      sendResponse(res, ApiResponse.error(error.message, statusCode));
    }
  };

  getBlogComments = async (req, res) => {
    try {
      const blogId = parseInt(req.params.blogId);
      const result = await this.commentService.getBlogComments(blogId);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 404));
    }
  };

  updateComment = async (req, res) => {
    try {
      const commentId = parseInt(req.params.id);
      const userId = req.user.userId;
      const updateData = req.body;

      const result = await this.commentService.updateComment(
        commentId,
        userId,
        updateData
      );
      sendResponse(res, result);
    } catch (error) {
      const statusCode = error.message.includes("not found")
        ? 404
        : error.message.includes("authorized")
        ? 403
        : 400;
      sendResponse(res, ApiResponse.error(error.message, statusCode));
    }
  };

  deleteComment = async (req, res) => {
    try {
      const commentId = parseInt(req.params.id);
      const userId = req.user.userId;

      const result = await this.commentService.deleteComment(commentId, userId);
      sendResponse(res, result);
    } catch (error) {
      const statusCode = error.message.includes("not found")
        ? 404
        : error.message.includes("authorized")
        ? 403
        : 400;
      sendResponse(res, ApiResponse.error(error.message, statusCode));
    }
  };
}

module.exports = CommentController;
