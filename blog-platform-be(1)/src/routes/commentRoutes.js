const express = require("express");
const CommentController = require("../controllers/commentController");
const { authenticateToken } = require("../middleware/authMiddleware");
const { commentValidation } = require("../validations/commentValidations");
const validateRequest = require("../middleware/validationMiddleware");

const router = express.Router();
const commentController = new CommentController();

/**
 * @swagger
 * components:
 *   schemas:
 *     Comment:
 *       type: object
 *       properties:
 *         commentId:
 *           type: integer
 *         userId:
 *           type: integer
 *         blogId:
 *           type: integer
 *         content:
 *           type: string
 *         parentCommentId:
 *           type: integer
 *         isEdited:
 *           type: boolean
 *         commenter:
 *           $ref: '#/components/schemas/UserProfile'
 */

/**
 * @swagger
 * /api/comments:
 *   post:
 *     summary: Create a new comment
 *     tags: [Comments]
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
 *               - content
 *             properties:
 *               blogId:
 *                 type: integer
 *                 example: 1
 *               content:
 *                 type: string
 *                 example: This is a great blog post!
 *               parentCommentId:
 *                 type: integer
 *                 description: ID of parent comment for replies
 *                 example: 1
 *     responses:
 *       201:
 *         description: Comment created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Blog not found
 */
router.post(
  "/",
  authenticateToken,
  validateRequest(commentValidation),
  commentController.createComment
);

/**
 * @swagger
 * /api/comments/blog/{blogId}:
 *   get:
 *     summary: Get comments for a blog post
 *     tags: [Comments]
 *     parameters:
 *       - in: path
 *         name: blogId
 *         required: true
 *         schema:
 *           type: integer
 *         description: Blog ID
 *     responses:
 *       200:
 *         description: Comments retrieved successfully
 *       404:
 *         description: Blog not found
 */
router.get("/blog/:blogId", commentController.getBlogComments);

/**
 * @swagger
 * /api/comments/{id}:
 *   put:
 *     summary: Update a comment
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Comment ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Content
 *             properties:
 *               content:
 *                 type: string
 *                 example: Updated comment content
 *     responses:
 *       200:
 *         description: Comment updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the comment author
 *       404:
 *         description: Comment not found
 */
router.put(
  "/:id",
  authenticateToken,
  validateRequest(commentValidation),
  commentController.updateComment
);

/**
 * @swagger
 * /api/comments/{id}:
 *   delete:
 *     summary: Delete a comment
 *     tags: [Comments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Comment ID
 *     responses:
 *       200:
 *         description: Comment deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the comment author
 *       404:
 *         description: Comment not found
 */
router.delete("/:id", authenticateToken, commentController.deleteComment);

module.exports = router;
