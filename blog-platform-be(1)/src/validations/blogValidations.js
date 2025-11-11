const Joi = require("joi");

const blogValidation = Joi.object({
  title: Joi.string().min(1).max(255).required(),
  content: Joi.string().min(1).max(10000).required(),
  tags: Joi.array().items(Joi.string().max(50)).max(10).optional(),
  isPublished: Joi.boolean().optional(),
});

module.exports = {
  blogValidation,
};
