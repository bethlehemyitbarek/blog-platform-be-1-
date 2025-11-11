const RatingRepository = require("../repositories/ratingRepository");
const BlogRepository = require("../repositories/blogRepository");
const { ApiResponse } = require("../utils/responseFormat");

class RatingService {
  constructor() {
    this.ratingRepository = new RatingRepository();
    this.blogRepository = new BlogRepository();
  }

  async rateBlog(ratingData) {
    try {
      // Check if blog exists
      const blog = await this.blogRepository.findById(ratingData.blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const rating = await this.ratingRepository.create(ratingData);
      return ApiResponse.created(rating, "Blog rated successfully");
    } catch (error) {
      throw error;
    }
  }

  async getBlogRating(blogId) {
    try {
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const ratingStats = await this.ratingRepository.getAverageRating(blogId);
      return ApiResponse.success(
        ratingStats,
        "Rating data retrieved successfully"
      );
    } catch (error) {
      throw error;
    }
  }

  async getUserRating(blogId, userId) {
    try {
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const userRating = await this.ratingRepository.getUserRating(
        blogId,
        userId
      );
      return ApiResponse.success(
        userRating,
        "User rating retrieved successfully"
      );
    } catch (error) {
      throw error;
    }
  }
}

module.exports = RatingService;
