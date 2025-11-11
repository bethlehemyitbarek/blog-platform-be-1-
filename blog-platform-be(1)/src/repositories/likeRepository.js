const BaseRepository = require("./baseRepository");
const { Like } = require("../models");

class LikeRepository extends BaseRepository {
  constructor() {
    super(Like);
  }

  async deleteByUserAndBlog(userId, blogId) {
    const result = await Like.destroy({
      where: {
        userId: userId,
        blogId: blogId,
      },
    });
    return result > 0;
  }

  async getLikeCount(blogId) {
    return await this.count({ blogId: blogId });
  }

  async checkUserLike(blogId, userId) {
    const like = await this.findOne({
      where: {
        blogId: blogId,
        userId: userId,
      },
    });
    return !!like;
  }
}

module.exports = LikeRepository;
