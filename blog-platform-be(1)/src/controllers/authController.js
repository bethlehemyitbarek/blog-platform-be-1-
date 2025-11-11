const AuthService = require("../services/authService");
const { sendResponse, ApiResponse } = require("../utils/responseFormat");

class AuthController {
  constructor() {
    this.authService = new AuthService();
  }

  register = async (req, res) => {
    try {
      const userData = {
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        name: req.body.name,
        bio: req.body.bio,
        profilePicture: req.body.profilePicture,
      };

      const result = await this.authService.register(userData);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 400));
    }
  };

  login = async (req, res) => {
    try {
      const { email, password } = req.body;
      const result = await this.authService.login(email, password);
      sendResponse(res, result);
    } catch (error) {
      sendResponse(res, ApiResponse.error(error.message, 401));
    }
  };
}

module.exports = AuthController;
