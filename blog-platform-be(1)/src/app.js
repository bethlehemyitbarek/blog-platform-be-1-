const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const { testConnection } = require("./config/database");
const { swaggerUi, specs } = require("./config/swagger");
const { ApiResponse, sendResponse } = require("./utils/responseFormat");

// Import routes
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const blogRoutes = require("./routes/blogRoutes");
const commentRoutes = require("./routes/commentRoutes");
const ratingRoutes = require("./routes/ratingRoutes");
const likeRoutes = require("./routes/likeRoutes");

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(
  cors({
    origin: process.env.ALLOWED_ORIGINS
      ? process.env.ALLOWED_ORIGINS.split(",")
      : ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
});
app.use("/api/", limiter);

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Database connection
testConnection();

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/likes", likeRoutes);

// Swagger documentation
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(specs, {
    explorer: true,
    customCss: ".swagger-ui .topbar { display: none }",
    customSiteTitle: "Blog Platform API Documentation",
  })
);

// Health check endpoint
app.get("/health", (req, res) => {
  sendResponse(
    res,
    ApiResponse.success(
      {
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        memory: process.memoryUsage(),
        env: process.env.NODE_ENV,
      },
      "Service is healthy"
    )
  );
});

// Root endpoint
app.get("/", (req, res) => {
  sendResponse(
    res,
    ApiResponse.success(
      {
        message: "Blog Platform API",
        version: "1.0.0",
        documentation: "/api-docs",
        health: "/health",
      },
      "Welcome to Blog Platform API"
    )
  );
});

// 404 handler
app.use("*", (req, res) => {
  sendResponse(res, ApiResponse.notFound("Endpoint not found"));
});

// Global error handler
app.use((error, req, res, next) => {
  console.error("Global error handler:", error);

  if (error.name === "ValidationError") {
    return sendResponse(res, ApiResponse.badRequest(error.message));
  }

  if (error.name === "SequelizeUniqueConstraintError") {
    return sendResponse(res, ApiResponse.conflict("Resource already exists"));
  }

  if (error.name === "SequelizeDatabaseError") {
    return sendResponse(res, ApiResponse.error("Database error", 500));
  }

  if (error.name === "JsonWebTokenError") {
    return sendResponse(res, ApiResponse.unauthorized("Invalid token"));
  }

  if (error.name === "TokenExpiredError") {
    return sendResponse(res, ApiResponse.unauthorized("Token expired"));
  }

  sendResponse(res, ApiResponse.error("Internal server error", 500));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(
    `Swagger documentation available at http://localhost:${PORT}/api-docs`
  );
});

module.exports = app;
