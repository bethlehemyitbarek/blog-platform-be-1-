const BaseRepository = require("./baseRepository");
const {
  Blog,
  User,
  Comment,
  Like,
  BlogRating,
  sequelize,
} = require("../models");
const { Op } = require("sequelize");

class BlogRepository extends BaseRepository {
  constructor() {
    super(Blog);
  }

  async getBlogWithDetails(blogId) {
    return await this.findById(blogId, {
      include: [
        {
          model: User,
          as: "author",
          attributes: ["userId", "username", "name", "profilePicture"],
        },
        {
          model: Comment,
          as: "comments",
          include: [
            {
              model: User,
              as: "commenter",
              attributes: ["userId", "username", "name", "profilePicture"],
            },
          ],
        },
        {
          model: Like,
          as: "likes",
          attributes: ["userId"],
        },
        {
          model: BlogRating,
          as: "ratings",
          attributes: ["ratingValue"],
        },
      ],
    });
  }

  async getUserBlogs(userId) {
    return await this.findAll(
      { userId: userId },
      {
        order: [["createdAt", "DESC"]],
        include: [
          {
            model: User,
            as: "author",
            attributes: ["userId", "username", "name"],
          },
        ],
      }
    );
  }

  async getPublishedBlogs(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    return await this.findAll(
      { isPublished: true },
      {
        limit,
        offset,
        order: [["publishedAt", "DESC"]],
        include: [
          {
            model: User,
            as: "author",
            attributes: ["userId", "username", "name", "profilePicture"],
          },
        ],
      }
    );
  }

  async searchBlogs(searchTerm, page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    return await this.findAll(
      {
        [Op.and]: [
          { isPublished: true },
          {
            [Op.or]: [
              { title: { [Op.iLike]: `%${searchTerm}%` } },
              { content: { [Op.iLike]: `%${searchTerm}%` } },
              { tags: { [Op.contains]: [searchTerm] } },
            ],
          },
        ],
      },
      {
        limit,
        offset,
        order: [["publishedAt", "DESC"]],
        include: [
          {
            model: User,
            as: "author",
            attributes: ["userId", "username", "name", "profilePicture"],
          },
        ],
      }
    );
  }

  async getBlogsByTag(tag, page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    return await this.findAll(
      {
        isPublished: true,
        tags: { [Op.contains]: [tag] },
      },
      {
        limit,
        offset,
        order: [["publishedAt", "DESC"]],
        include: [
          {
            model: User,
            as: "author",
            attributes: ["userId", "username", "name", "profilePicture"],
          },
        ],
      }
    );
  }

  async getAverageRating(blogId) {
    const result = await BlogRating.findOne({
      where: { blogId: blogId },
      attributes: [
        [sequelize.fn("AVG", sequelize.col("ratingValue ")), "averageRating"],
        [sequelize.fn("COUNT", sequelize.col("ratingValue ")), "ratingCount"],
      ],
    });

    return {
      averageRating: parseFloat(result?.dataValues.averageRating) || 0,
      ratingCount: parseInt(result?.dataValues.ratingCount) || 0,
    };
  }
}

module.exports = BlogRepository;
