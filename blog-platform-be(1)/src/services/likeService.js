const LikeRepository = require("../repositories/likeRepository");
const BlogRepository = require("../repositories/blogRepository");
const { ApiResponse } = require("../utils/responseFormat");

class LikeService {
  constructor() {
    this.likeRepository = new LikeRepository();
    this.blogRepository = new BlogRepository();
  }

  async likeBlog(blogId, userId) {
    try {
      // Check if blog exists
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const like = await this.likeRepository.create({
        blogId: blogId,
        userId: userId,
      });
      return ApiResponse.created(like, "Blog liked successfully");
    } catch (error) {
      throw error;
    }
  }

  async unlikeBlog(blogId, userId) {
    try {
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const deleted = await this.likeRepository.deleteByUserAndBlog(
        userId,
        blogId
      );
      if (!deleted) {
        throw new Error("Like not found");
      }

      return ApiResponse.success(null, "Blog unliked successfully");
    } catch (error) {
      throw error;
    }
  }

  async getLikeCount(blogId) {
    try {
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const likeCount = await this.likeRepository.getLikeCount(blogId);
      return ApiResponse.success(
        { likeCount },
        "Like count retrieved successfully"
      );
    } catch (error) {
      throw error;
    }
  }

  async checkUserLike(blogId, userId) {
    try {
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const hasLiked = await this.likeRepository.checkUserLike(blogId, userId);
      return ApiResponse.success(
        { hasLiked },
        "Like status retrieved successfully"
      );
    } catch (error) {
      throw error;
    }
  }
}

module.exports = LikeService;
