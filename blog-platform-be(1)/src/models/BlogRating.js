const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const BlogRating = sequelize.define(
  "BlogRating",
  {
    ratingId: {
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
    ratingValue: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5,
      },
    },
  },
  {
    tableName: "BlogRatings",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["userId", "blogId"],
      },
      {
        fields: ["blogId", "ratingValue"],
      },
    ],
    hooks: {
      beforeCreate: async (rating) => {
        // Check if user has already rated this blog
        const existingRating = await BlogRating.findOne({
          where: {
            userId: rating.userId,
            blogId: rating.blogId,
          },
        });

        if (existingRating) {
          throw new Error("User has already rated this blog");
        }
      },
    },
  }
);

module.exports = BlogRating;
