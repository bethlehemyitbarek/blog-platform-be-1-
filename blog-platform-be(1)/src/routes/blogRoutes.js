const express = require("express");
const BlogController = require("../controllers/blogController");
const { authenticateToken } = require("../middleware/authMiddleware");
const { blogValidation } = require("../validations/blogValidations");
const validateRequest = require("../middleware/validationMiddleware");

const router = express.Router();
const blogController = new BlogController();

/**
 * @swagger
 * components:
 *   schemas:
 *     Blog:
 *       type: object
 *       properties:
 *         blogId:
 *           type: integer
 *         userId:
 *           type: integer
 *         title:
 *           type: string
 *         content:
 *           type: string
 *         tags:
 *           type: array
 *           items:
 *             type: string
 *         isPublished:
 *           type: boolean
 *         publishedAt:
 *           type: string
 *         excerpt:
 *           type: string
 *         slug:
 *           type: string
 *         author:
 *           $ref: '#/components/schemas/UserProfile'
 */

/**
 * @swagger
 * /api/blogs:
 *   post:
 *     summary: Create a new blog post
 *     tags: [Blogs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - Title
 *               - Content
 *             properties:
 *               title:
 *                 type: string
 *                 example: My First Blog Post
 *               content:
 *                 type: string
 *                 example: This is the content of my first blog post.
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["technology", "programming"]
 *               isPublished:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Blog created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post(
  "/",
  authenticateToken,
  validateRequest(blogValidation),
  blogController.createBlog
);

/**
 * @swagger
 * /api/blogs:
 *   get:
 *     summary: Get all published blogs with pagination
 *     tags: [Blogs]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Blogs retrieved successfully
 */
router.get("/", blogController.getPublishedBlogs);

/**
 * @swagger
 * /api/blogs/my-blogs:
 *   get:
 *     summary: Get current user's blogs
 *     tags: [Blogs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: User blogs retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get("/my-blogs", authenticateToken, blogController.getUserBlogs);

/**
 * @swagger
 * /api/blogs/search:
 *   get:
 *     summary: Search blog posts
 *     tags: [Blogs]
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *         description: Search term for title, content, or tags
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Blogs found successfully
 */
router.get("/search", blogController.searchBlogs);

/**
 * @swagger
 * /api/blogs/tag/{tag}:
 *   get:
 *     summary: Get blogs by tag
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: tag
 *         required: true
 *         schema:
 *           type: string
 *         description: Tag to filter by
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Blogs retrieved successfully
 */
router.get("/tag/:tag", blogController.getBlogsByTag);

/**
 * @swagger
 * /api/blogs/{id}:
 *   get:
 *     summary: Get a specific blog post by ID
 *     tags: [Blogs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Blog ID
 *     responses:
 *       200:
 *         description: Blog retrieved successfully
 *       404:
 *         description: Blog not found
 */
router.get("/:id", blogController.getBlog);

/**
 * @swagger
 * /api/blogs/{id}:
 *   put:
 *     summary: Update a blog post
 *     tags: [Blogs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Blog ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated Blog Title
 *               content:
 *                 type: string
 *                 example: Updated blog content.
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["updated", "tags"]
 *               isPublished:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Blog updated successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the blog author
 *       404:
 *         description: Blog not found
 */
router.put(
  "/:id",
  authenticateToken,
  validateRequest(blogValidation),
  blogController.updateBlog
);

/**
 * @swagger
 * /api/blogs/{id}:
 *   delete:
 *     summary: Delete a blog post
 *     tags: [Blogs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Blog ID
 *     responses:
 *       200:
 *         description: Blog deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not the blog author
 *       404:
 *         description: Blog not found
 */
router.delete("/:id", authenticateToken, blogController.deleteBlog);

module.exports = router;
