const express = require("express");
const RatingController = require("../controllers/ratingController");
const { authenticateToken } = require("../middleware/authMiddleware");
const { ratingValidation } = require("../validations/ratingValidations");
const validateRequest = require("../middleware/validationMiddleware");

const router = express.Router();
const ratingController = new RatingController();

/**
 * @swagger
 * components:
 *   schemas:
 *     Rating:
 *       type: object
 *       properties:
 *         ratingId:
 *           type: integer
 *         userId:
 *           type: integer
 *         blogId:
 *           type: integer
 *         ratingValue:
 *           type: integer
 *           minimum: 1
 *           maximum: 5
 */

/**
 * @swagger
 * /api/ratings:
 *   post:
 *     summary: Rate a blog post
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - blogId
 *               - ratingValue
 *             properties:
 *               blogId:
 *                 type: integer
 *                 example: 1
 *               ratingValue:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *     responses:
 *       201:
 *         description: Blog rated successfully
 *       400:
 *         description: Validation error or already rated
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Blog not found
 */
router.post(
  "/",
  authenticateToken,
  validateRequest(ratingValidation),
  ratingController.rateBlog
);

/**
 * @swagger
 * /api/ratings/blog/{blogId}:
 *   get:
 *     summary: Get average rating for a blog
 *     tags: [Ratings]
 *     parameters:
 *       - in: path
 *         name: blogId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Blog ID
 *     responses:
 *       200:
 *         description: Rating data retrieved successfully
 *       404:
 *         description: Blog not found
 */
router.get("/blog/:blogId", ratingController.getBlogRating);

/**
 * @swagger
 * /api/ratings/blog/{blogId}/user:
 *   get:
 *     summary: Get user's rating for a blog
 *     tags: [Ratings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: blogId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Blog ID
 *     responses:
 *       200:
 *         description: User rating retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Blog not found
 */
router.get(
  "/blog/:blogId/user",
  authenticateToken,
  ratingController.getUserRating
);

module.exports = router;
