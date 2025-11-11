const request = require("supertest");
const app = require("../src/app");
const { User } = require("../src/models");

describe("Authentication API", () => {
  beforeAll(async () => {
    // Clear users table before tests
    await User.destroy({ where: {} });
  });

  describe("POST /api/auth/register", () => {
    it("should register a new user", async () => {
      const userData = {
        Username: "testuser",
        Email: "test@example.com",
        Password: "password123",
        Name: "Test User",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(userData)
        .expect(201);

      expect(response.body.status).toBe("success");
      expect(response.body.data.user).toHaveProperty("userId");
      expect(response.body.data.user.Username).toBe(userData.Username);
      expect(response.body.data.user.Email).toBe(userData.Email);
      expect(response.body.data).toHaveProperty("token");
    });

    it("should not register user with existing email", async () => {
      const userData = {
        Username: "testuser2",
        Email: "test@example.com",
        Password: "password123",
        Name: "Test User 2",
      };

      const response = await request(app)
        .post("/api/auth/register")
        .send(userData)
        .expect(400);

      expect(response.body.status).toBe("error");
    });
  });

  describe("POST /api/auth/login", () => {
    it("should login with valid credentials", async () => {
      const loginData = {
        email: "test@example.com",
        password: "password123",
      };

      const response = await request(app)
        .post("/api/auth/login")
        .send(loginData)
        .expect(200);

      expect(response.body.status).toBe("success");
      expect(response.body.data).toHaveProperty("token");
    });

    it("should not login with invalid credentials", async () => {
      const loginData = {
        email: "test@example.com",
        password: "wrongpassword",
      };

      const response = await request(app)
        .post("/api/auth/login")
        .send(loginData)
        .expect(401);

      expect(response.body.status).toBe("error");
    });
  });
});
