const express = require("express");
const LikeController = require("../controllers/likeController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();
const likeController = new LikeController();

/**
 * @swagger
 * components:
 *   schemas:
 *     Like:
 *       type: object
 *       properties:
 *         likeId:
 *           type: integer
 *         userId:
 *           type: integer
 *         blogId:
 *           type: integer
 */

/**
 * @swagger
 * /api/likes/blog/{blogId}:
 *   post:
 *     summary: Like a blog post
 *     tags: [Likes]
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
 *       201:
 *         description: Blog liked successfully
 *       400:
 *         description: Already liked this blog
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Blog not found
 */
router.post("/blog/:blogId", authenticateToken, likeController.likeBlog);

/**
 * @swagger
 * /api/likes/blog/{blogId}:
 *   delete:
 *     summary: Unlike a blog post
 *     tags: [Likes]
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
 *         description: Blog unliked successfully
 *       400:
 *         description: Not liked this blog
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Blog not found
 */
router.delete("/blog/:blogId", authenticateToken, likeController.unlikeBlog);

/**
 * @swagger
 * /api/likes/blog/{blogId}/count:
 *   get:
 *     summary: Get like count for a blog
 *     tags: [Likes]
 *     parameters:
 *       - in: path
 *         name: blogId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Blog ID
 *     responses:
 *       200:
 *         description: Like count retrieved successfully
 *       404:
 *         description: Blog not found
 */
router.get("/blog/:blogId/count", likeController.getLikeCount);

/**
 * @swagger
 * /api/likes/blog/{blogId}/user:
 *   get:
 *     summary: Check if user liked a blog
 *     tags: [Likes]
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
 *         description: Like status retrieved successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Blog not found
 */
router.get(
  "/blog/:blogId/user",
  authenticateToken,
  likeController.checkUserLike
);

module.exports = router;
