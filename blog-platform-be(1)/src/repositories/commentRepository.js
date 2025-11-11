const BaseRepository = require("./baseRepository");
const { Comment, User } = require("../models");

class CommentRepository extends BaseRepository {
  constructor() {
    super(Comment);
  }

  async getBlogComments(blogId) {
    return await this.findAll(
      { blogId: blogId },
      {
        include: [
          {
            model: User,
            as: "commenter",
            attributes: ["userId", "username", "name", "profilePicture"],
          },
        ],
        order: [["createdAt", "ASC"]],
      }
    );
  }
}

module.exports = CommentRepository;
