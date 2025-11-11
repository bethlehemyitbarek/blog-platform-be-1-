const BlogService = require("../services/blogService");
const { sendResponse, ApiResponse } = require("../utils/responseFormat");

class BlogController {
  constructor() {
    this.blogService = new BlogService();
  }

  createBlog = async (req, res) => {
    try {
      const blogData = { ...req.body, userId: req.user.userId };
      const result = await this.blogService.createBlog(blogData);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };

  getBlog = async (req, res) => {
    try {
      const blogId = parseInt(req.params.id);
      const result = await this.blogService.getBlog(blogId);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 404));
    }
  };

  getPublishedBlogs = async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const result = await this.blogService.getPublishedBlogs(page, limit);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };

  getUserBlogs = async (req, res) => {
    try {
      const userId = req.user.userId;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const result = await this.blogService.getUserBlogs(userId, page, limit);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };

  updateBlog = async (req, res) => {
    try {
      const blogId = parseInt(req.params.id);
      const userId = req.user.userId;
      const updateData = req.body;

      const result = await this.blogService.updateBlog(
        blogId,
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

  deleteBlog = async (req, res) => {
    try {
      const blogId = parseInt(req.params.id);
      const userId = req.user.userId;

      const result = await this.blogService.deleteBlog(blogId, userId);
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

  searchBlogs = async (req, res) => {
    try {
      const { q } = req.query;
      if (!q) {
        return sendResponse(
          res,
          ApiResponse.badRequest("Search query is required")
        );
      }
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await this.blogService.searchBlogs(q, page, limit);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };

  getBlogsByTag = async (req, res) => {
    try {
      const { tag } = req.params;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await this.blogService.getBlogsByTag(tag, page, limit);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };
}

module.exports = BlogController;
