const CommentRepository = require("../repositories/commentRepository");
const BlogRepository = require("../repositories/blogRepository");
const { ApiResponse } = require("../utils/responseFormat");

class CommentService {
  constructor() {
    this.commentRepository = new CommentRepository();
    this.blogRepository = new BlogRepository();
  }

  async createComment(commentData) {
    try {
      // Check if blog exists
      const blog = await this.blogRepository.findById(commentData.blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const comment = await this.commentRepository.create(commentData);
      return ApiResponse.created(comment, "Comment created successfully");
    } catch (error) {
      throw error;
    }
  }

  async getBlogComments(blogId) {
    try {
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      const comments = await this.commentRepository.getBlogComments(blogId);
      return ApiResponse.success(comments, "Comments retrieved successfully");
    } catch (error) {
      throw error;
    }
  }

  async updateComment(commentId, userId, updateData) {
    try {
      const comment = await this.commentRepository.findById(commentId);
      if (!comment) {
        throw new Error("Comment not found");
      }

      if (comment.userId !== userId) {
        throw new Error("Not authorized to update this comment");
      }

      const updatedComment = await this.commentRepository.update(
        commentId,
        updateData
      );
      return ApiResponse.success(
        updatedComment,
        "Comment updated successfully"
      );
    } catch (error) {
      throw error;
    }
  }

  async deleteComment(commentId, userId) {
    try {
      const comment = await this.commentRepository.findById(commentId);
      if (!comment) {
        throw new Error("Comment not found");
      }

      if (comment.userId !== userId) {
        throw new Error("Not authorized to delete this comment");
      }

      await this.commentRepository.delete(commentId);
      return ApiResponse.success(null, "Comment deleted successfully");
    } catch (error) {
      throw error;
    }
  }
}

module.exports = CommentService;
