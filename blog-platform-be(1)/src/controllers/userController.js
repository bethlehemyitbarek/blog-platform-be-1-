const UserService = require("../services/userService");
const { sendResponse, ApiResponse } = require("../utils/responseFormat");

class UserController {
  constructor() {
    this.userService = new UserService();
  }

  getUserProfile = async (req, res) => {
    try {
      const userId = req.user.userId;
      const result = await this.userService.getUserProfile(userId);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 404));
    }
  };

  updateUserProfile = async (req, res) => {
    try {
      const userId = req.user.userId;
      const updateData = req.body;
      const result = await this.userService.updateUserProfile(
        userId,
        updateData
      );
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };

  searchUsers = async (req, res) => {
    try {
      const { q } = req.query;
      if (!q) {
        return sendResponse(
          res,
          ApiResponse.badRequest("Search query is required")
        );
      }
      const result = await this.userService.searchUsers(q);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };

  followUser = async (req, res) => {
    try {
      const followerId = req.user.userId;
      const followingId = parseInt(req.params.userId);

      const result = await this.userService.followUser(followerId, followingId);
      sendResponse(res, result);
    } catch (error) {
      const statusCode = error.message.includes("not found") ? 404 : 400;
      sendResponse(res, ApiResponse.error(error.message, statusCode));
    }
  };

  unfollowUser = async (req, res) => {
    try {
      const followerId = req.user.userId;
      const followingId = parseInt(req.params.userId);

      const result = await this.userService.unfollowUser(
        followerId,
        followingId
      );
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };
}

module.exports = UserController;
