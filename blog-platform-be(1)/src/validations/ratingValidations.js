const Joi = require("joi");

const ratingValidation = Joi.object({
  blogId: Joi.number().integer().positive().required(),
  ratingValue: Joi.number().integer().min(1).max(5).required(),
});

module.exports = {
  ratingValidation,
};
