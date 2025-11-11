const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Blog = sequelize.define(
  "Blog",
  {
    blogId: {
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
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        len: [1, 255],
        notEmpty: true,
      },
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        len: [1, 10000],
        notEmpty: true,
      },
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
      validate: {
        isValidTags(value) {
          if (value && value.length > 10) {
            throw new Error("Cannot have more than 10 tags");
          }
          if (value) {
            value.forEach((tag) => {
              if (tag.length > 50) {
                throw new Error("Tag cannot be longer than 50 characters");
              }
            });
          }
        },
      },
    },
    isPublished: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    excerpt: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },
    slug: {
      type: DataTypes.STRING(300),
      unique: true,
      allowNull: true,
    },
  },
  {
    tableName: "Blogs",
    timestamps: true,
    hooks: {
      beforeValidate: (blog) => {
        if (blog.title) {
          // Generate slug from title
          blog.Slug = blog.title
            .toLowerCase()
            .replace(/[^a-z0-9 -]/g, "")
            .replace(/\s+/g, "-")
            .replace(/-+/g, "-")
            .substring(0, 300);
        }

        // Generate excerpt from content
        if (blog.content && !blog.excerpt) {
          blog.excerpt = blog.content.substring(0, 197) + "...";
        }

        // Set publishedAt if publishing
        if (blog.isPublished && !blog.publishedAt) {
          blog.publishedAt = new Date();
        }
      },
    },
    indexes: [
      {
        fields: ["slug"],
      },
      {
        fields: ["userId"],
      },
      {
        fields: ["isPublished", "publishedAt"],
      },
    ],
  }
);

module.exports = Blog;
