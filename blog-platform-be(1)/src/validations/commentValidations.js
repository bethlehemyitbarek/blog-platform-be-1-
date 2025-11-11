const Joi = require("joi");

const commentValidation = Joi.object({
  blogId: Joi.number().integer().positive().required(),
  content: Joi.string().min(1).max(1000).required(),
  parentCommentId: Joi.number().integer().positive().optional(),
});

module.exports = {
  commentValidation,
};
