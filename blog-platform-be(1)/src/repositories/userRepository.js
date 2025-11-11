const BaseRepository = require("./baseRepository");
const { User, Blog, Follow } = require("../models");
const { Op } = require("sequelize");

class UserRepository extends BaseRepository {
  constructor() {
    super(User);
  }

  async findByEmail(email) {
    return await this.findOne({ email: email });
  }

  async findByUsername(username) {
    return await this.findOne({ username: username });
  }

  async getUserWithBlogs(userId) {
    return await this.findById(userId, {
      include: [
        {
          model: Blog,
          as: "blogs",
          attributes: ["blogId", "title", "createdAt", "isPublished"],
        },
      ],
    });
  }

  async getFollowers(userId) {
    const user = await this.findById(userId, {
      include: [
        {
          model: User,
          as: "followers",
          through: { attributes: [] },
          attributes: ["userId", "username", "name", "profilePicture"],
        },
      ],
    });
    return user ? user.followers : [];
  }

  async getFollowing(userId) {
    const user = await this.findById(userId, {
      include: [
        {
          model: User,
          as: "following",
          through: { attributes: [] },
          attributes: ["userId", "username", "name", "profilePicture"],
        },
      ],
    });
    return user ? user.following : [];
  }

  async followUser(followerId, followingId) {
    const follow = await Follow.create({
      followerId: followerId,
      followingId: followingId,
    });
    return follow;
  }

  async unfollowUser(followerId, followingId) {
    const result = await Follow.destroy({
      where: {
        followerId: followerId,
        followingId: followingId,
      },
    });
    return result > 0;
  }

  async isFollowing(followerId, followingId) {
    const follow = await Follow.findOne({
      where: {
        followerId: followerId,
        followingId: followingId,
      },
    });
    return !!follow;
  }

  async searchUsers(searchTerm) {
    return await this.findAll({
      where: {
        [Op.or]: [
          { username: { [Op.iLike]: `%${searchTerm}%` } },
          { name: { [Op.iLike]: `%${searchTerm}%` } },
          { email: { [Op.iLike]: `%${searchTerm}%` } },
        ],
      },
      attributes: [
        "userId",
        "username",
        "name",
        "email",
        "bio",
        "profilePicture",
      ],
    });
  }
}

module.exports = UserRepository;
