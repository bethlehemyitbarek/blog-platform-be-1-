const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/database");

const Follow = sequelize.define(
  "Follow",
  {
    followId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    followerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Users",
        key: "userId",
      },
    },
    followingId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "Users",
        key: "userId",
      },
    },
  },
  {
    tableName: "Follows",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["followerId", "followingId"],
      },
      {
        fields: ["followerId"],
      },
      {
        fields: ["followingId"],
      },
    ],
    hooks: {
      beforeCreate: async (follow) => {
        // Prevent self-follow
        if (follow.followerId === follow.followingId) {
          throw new Error("Cannot follow yourself");
        }

        // Check if already following
        const existingFollow = await Follow.findOne({
          where: {
            followerId: follow.followerId,
            followingId: follow.followingId,
          },
        });

        if (existingFollow) {
          throw new Error("Already following this user");
        }
      },
    },
  }
);

module.exports = Follow;
