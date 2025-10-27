const Joi = require("joi");

const announcementJoiSchema = Joi.object({
  title: Joi.string().min(3).max(150).required().messages({
    "string.base": "Title must be a string.",
    "string.empty": "Title is required.",
    "string.min": "Title must be at least 3 characters long.",
    "string.max": "Title cannot exceed 150 characters.",
    "any.required": "Title is required.",
  }),
  description: Joi.string().min(5).max(2000).required().messages({
    "string.base": "Description must be a string.",
    "string.empty": "Description is required.",
    "string.min": "Description must be at least 5 characters long.",
    "string.max": "Description cannot exceed 2000 characters.",
    "any.required": "Description is required.",
  }),
});

module.exports = {
  announcementJoiSchema,
};
