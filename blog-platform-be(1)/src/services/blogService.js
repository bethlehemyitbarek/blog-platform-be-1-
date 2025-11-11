const BlogRepository = require("../repositories/blogRepository");
const { ApiResponse } = require("../utils/responseFormat");

class BlogService {
  constructor() {
    this.blogRepository = new BlogRepository();
  }

  async createBlog(blogData) {
    try {
      const blog = await this.blogRepository.create(blogData);
      return ApiResponse.created(blog, "Blog created successfully");
    } catch (error) {
      throw error;
    }
  }

  async getBlog(blogId) {
    try {
      const blog = await this.blogRepository.getBlogWithDetails(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }
      return ApiResponse.success(blog, "Blog retrieved successfully");
    } catch (error) {
      throw error;
    }
  }

  async getPublishedBlogs(page = 1, limit = 10) {
    try {
      const blogs = await this.blogRepository.getPublishedBlogs(page, limit);
      return ApiResponse.success(
        blogs,
        "Published blogs retrieved successfully"
      );
    } catch (error) {
      throw error;
    }
  }

  async getUserBlogs(userId, page = 1, limit = 10) {
    try {
      const blogs = await this.blogRepository.getUserBlogs(userId);
      return ApiResponse.success(blogs, "User blogs retrieved successfully");
    } catch (error) {
      throw error;
    }
  }

  async updateBlog(blogId, userId, updateData) {
    try {
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      if (blog.userId !== userId) {
        throw new Error("Not authorized to update this blog");
      }

      const updatedBlog = await this.blogRepository.update(blogId, updateData);
      return ApiResponse.success(updatedBlog, "Blog updated successfully");
    } catch (error) {
      throw error;
    }
  }

  async deleteBlog(blogId, userId) {
    try {
      const blog = await this.blogRepository.findById(blogId);
      if (!blog) {
        throw new Error("Blog not found");
      }

      if (blog.userId !== userId) {
        throw new Error("Not authorized to delete this blog");
      }

      await this.blogRepository.delete(blogId);
      return ApiResponse.success(null, "Blog deleted successfully");
    } catch (error) {
      throw error;
    }
  }

  async searchBlogs(searchTerm, page = 1, limit = 10) {
    try {
      const blogs = await this.blogRepository.searchBlogs(
        searchTerm,
        page,
        limit
      );
      return ApiResponse.success(blogs, "Blogs found successfully");
    } catch (error) {
      throw error;
    }
  }

  async getBlogsByTag(tag, page = 1, limit = 10) {
    try {
      const blogs = await this.blogRepository.getBlogsByTag(tag, page, limit);
      return ApiResponse.success(blogs, "Blogs retrieved by tag successfully");
    } catch (error) {
      throw error;
    }
  }
}

module.exports = BlogService;
