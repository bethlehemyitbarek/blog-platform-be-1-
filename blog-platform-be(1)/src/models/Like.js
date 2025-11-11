const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Like = sequelize.define(
  "Like",
  {
    likeId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Users",
        key: "userId",
      },
    },
    blogId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Blogs",
        key: "blogId",
      },
    },
  },
  {
    tableName: "Likes",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["userId", "blogId"],
      },
      {
        fields: ["blogId"],
      },
    ],
    hooks: {
      beforeCreate: async (like) => {
        // Check if user has already liked this blog
        const existingLike = await Like.findOne({
          where: {
            userId: like.userId,
            blogId: like.blogId,
          },
        });

        if (existingLike) {
          throw new Error("User has already liked this blog");
        }
      },
    },
  }
);

module.exports = Like;
