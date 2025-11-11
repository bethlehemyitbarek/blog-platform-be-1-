const BaseRepository = require("./baseRepository");
const { BlogRating, sequelize } = require("../models");

class RatingRepository extends BaseRepository {
  constructor() {
    super(BlogRating);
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

  async getUserRating(blogId, userId) {
    return await this.findOne({
      where: {
        blogId: blogId,
        userId: userId,
      },
    });
  }
}

module.exports = RatingRepository;
