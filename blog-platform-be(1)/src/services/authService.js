const UserRepository = require("../repositories/userRepository");
const { ApiResponse } = require("../utils/responseFormat");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

class AuthService {
  constructor() {
    this.userRepository = new UserRepository();
  }

  async register(userData) {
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

      // Generate JWT token
      const token = this.generateToken(user);

      // Remove password from response
      const { password, ...userWithoutPassword } = user.toJSON();

      return ApiResponse.created(
        { user: userWithoutPassword, token },
        "User registered successfully"
      );
    } catch (error) {
      throw error;
    }
  }

  async login(email, password) {
    try {
      const user = await this.userRepository.findByEmail(email);
      if (!user) {
        throw new Error("Invalid email or password");
      }

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new Error("Invalid email or password");
      }

      // Generate JWT token
      const token = this.generateToken(user);

      // Remove password from response
      const { password: userPassword, ...userWithoutPassword } = user.toJSON();

      return ApiResponse.success(
        { user: userWithoutPassword, token },
        "Login successful"
      );
    } catch (error) {
      throw error;
    }
  }

  generateToken(user) {
    const payload = {
      userId: user.userId,
      email: user.email,
      role: user.role,
    };

    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    });
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error("Invalid token");
    }
  }
}

module.exports = AuthService;
