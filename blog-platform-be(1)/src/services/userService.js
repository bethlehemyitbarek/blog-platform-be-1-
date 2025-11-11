const UserRepository = require("../repositories/userRepository");
const { ApiResponse } = require("../utils/responseFormat");
const bcrypt = require("bcryptjs");

class UserService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async createUser(userData) {
    try {
      // Check if user already exists
      const existingUser = await this.userRepository.findByEmail(
        userData.email
      );
      if (existingUser) {
        throw new Error("User with this email already exists");
      }

      const existingUsername = await this.userRepository.findByUsername(
        userData.username
      );
      if (existingUsername) {
        throw new Error("Username already taken");
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(userData.password, 12);
      userData.password = hashedPassword;

      const user = await this.userRepository.create(userData);

      // Remove password from response
      const { password, ...userWithoutPassword } = user.toJSON();

      return ApiResponse.created(
        userWithoutPassword,
        "User created successfully"
      );
    } catch (error) {
      throw error;
    }
  }

  async getUserProfile(userId) {
    try {
      const user = await this.userRepository.getUserWithBlogs(userId);
      if (!user) {
        throw new Error("User not found");
      }

      const { password, ...userWithoutPassword } = user.toJSON();
      return ApiResponse.success(
        userWithoutPassword,
        "User profile retrieved successfully"
      );
    } catch (error) {
      throw error;
    }
  }

  async updateUserProfile(userId, updateData) {
    try {
      // Don't allow password updates through this method
      if (updateData.password) {
        delete updateData.password;
      }

      const updatedUser = await this.userRepository.update(userId, updateData);
      if (!updatedUser) {
        throw new Error("User not found");
      }

      const { password, ...userWithoutPassword } = updatedUser.toJSON();
      return ApiResponse.success(
        userWithoutPassword,
        "User profile updated successfully"
      );
    } catch (error) {
      throw error;
    }
  }

  async followUser(followerId, followingId) {
    try {
      if (followerId === followingId) {
        throw new Error("Cannot follow yourself");
      }

      const followingUser = await this.userRepository.findById(followingId);
      if (!followingUser) {
        throw new Error("User to follow not found");
      }

      const alreadyFollowing = await this.userRepository.isFollowing(
        followerId,
        followingId
      );
      if (alreadyFollowing) {
        throw new Error("Already following this user");
      }

      await this.userRepository.followUser(followerId, followingId);
      return ApiResponse.success(null, "User followed successfully");
    } catch (error) {
      throw error;
    }
  }

  async unfollowUser(followerId, followingId) {
    try {
      const unfollowed = await this.userRepository.unfollowUser(
        followerId,
        followingId
      );
      if (!unfollowed) {
        throw new Error("Not following this user");
      }

      return ApiResponse.success(null, "User unfollowed successfully");
    } catch (error) {
      throw error;
    }
  }

  async searchUsers(searchTerm) {
    try {
      const users = await this.userRepository.searchUsers(searchTerm);
      return ApiResponse.success(users, "Users retrieved successfully");
    } catch (error) {
      throw error;
    }
  }
}

module.exports = UserService;
