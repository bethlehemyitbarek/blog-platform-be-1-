const User = require("./User");
const Blog = require("./Blog");
const BlogRating = require("./BlogRating");
const Comment = require("./Comment");
const Like = require("./Like");
const Follow = require("./Follow");

// Define Associations

// User - Blog (One-to-Many)
User.hasMany(Blog, {
  foreignKey: "userId",
  as: "blogs",
  onDelete: "CASCADE",
});
Blog.belongsTo(User, {
  foreignKey: "userId",
  as: "author",
});

// User - BlogRating (One-to-Many)
User.hasMany(BlogRating, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
BlogRating.belongsTo(User, {
  foreignKey: "userId",
});

// Blog - BlogRating (One-to-Many)
Blog.hasMany(BlogRating, {
  foreignKey: "blogId",
  as: "ratings",
  onDelete: "CASCADE",
});
BlogRating.belongsTo(Blog, {
  foreignKey: "blogId",
});

// User - Comment (One-to-Many)
User.hasMany(Comment, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
Comment.belongsTo(User, {
  foreignKey: "userId",
  as: "commenter",
});

// Blog - Comment (One-to-Many)
Blog.hasMany(Comment, {
  foreignKey: "blogId",
  as: "comments",
  onDelete: "CASCADE",
});
Comment.belongsTo(Blog, {
  foreignKey: "blogId",
});

// Comment - Comment (Self-referential for replies)
Comment.hasMany(Comment, {
  foreignKey: "ParentCommentID",
  as: "replies",
  onDelete: "CASCADE",
});
Comment.belongsTo(Comment, {
  foreignKey: "ParentCommentID",
  as: "parent",
});

// User - Like (One-to-Many)
User.hasMany(Like, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
Like.belongsTo(User, {
  foreignKey: "userId",
});

// Blog - Like (One-to-Many)
Blog.hasMany(Like, {
  foreignKey: "blogId",
  as: "likes",
  onDelete: "CASCADE",
});
Like.belongsTo(Blog, {
  foreignKey: "blogId",
});

// User - Follow (Self-referential Many-to-Many)
User.belongsToMany(User, {
  through: Follow,
  as: "Followers",
  foreignKey: "followingId",
  otherKey: "followerId",
});

User.belongsToMany(User, {
  through: Follow,
  as: "Following",
  foreignKey: "followerId",
  otherKey: "followingId",
});

// Direct associations for Follow model
Follow.belongsTo(User, {
  foreignKey: "followerId",
  as: "follower",
});
Follow.belongsTo(User, {
  foreignKey: "followingId",
  as: "following",
});

module.exports = {
  User,
  Blog,
  BlogRating,
  Comment,
  Like,
  Follow,
};
