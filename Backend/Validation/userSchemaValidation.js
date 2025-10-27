const Joi = require("joi");

const userJoiSchema = Joi.object({
  name: Joi.string().min(2).max(50).required().messages({
    "string.min": "Name must be at least 2 characters long.",
    "string.max": "Name cannot exceed 50 characters.",
    "string.empty": "Name is required.",
    "any.required": "Name is required.",
  }),
  email: Joi.string().email().required().messages({
    "string.email":
      "Please enter a valid email address (e.g., user@example.com).",
    "string.empty": "Email is required.",
    "any.required": "Email is required.",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters long.",
    "string.empty": "Password is required.",
    "any.required": "Password is required.",
  }),
  houseNumber: Joi.string().required().messages({
    "string.empty": "House Number is required.",
    "any.required": "House Number is required.",
  }),
  mobileNumber: Joi.string()
    .pattern(/^[0-9]{11}$/)
    .required()
    .messages({
      "string.pattern.base": "Mobile Number must be an 11-digit number.",
      "string.empty": "Mobile Number is required.",
      "any.required": "Mobile Number is required.",
    }),
  profilePic: Joi.string().allow("").messages({
    "string.base": "Profile picture must be a string.",
  }),
  designation: Joi.string().required().messages({
    "string.empty": "Designation is required.",
    "any.required": "Designation is required.",
  }),
});

module.exports = {
  userJoiSchema,
};
