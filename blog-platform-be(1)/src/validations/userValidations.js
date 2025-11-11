const Joi = require("joi");

const registerValidation = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  name: Joi.string().max(100).required(),
  bio: Joi.string().max(500).optional().allow(""),
  profilePicture: Joi.string().uri().optional().allow(""),
});

const loginValidation = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const updateProfileValidation = Joi.object({
  username: Joi.string().alphanum().min(3).max(30).optional(),
  name: Joi.string().max(100).optional(),
  bio: Joi.string().max(500).optional().allow(""),
  profilePicture: Joi.string().uri().optional().allow(""),
});

module.exports = {
  registerValidation,
  loginValidation,
  updateProfileValidation,
};
