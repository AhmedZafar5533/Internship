const Joi = require("joi");

const complaintValidationSchema = Joi.object({
  reason: Joi.string()
    .when("complaintType", {
      is: "special",
      then: Joi.optional().allow(""),
      otherwise: Joi.string().min(5).required(),
    })
    .messages({
      "string.empty": "Reason is required for this complaint type",
      "string.min": "Reason must be at least 5 characters long",
    }),

  resources: Joi.array()
    .items(
      Joi.object({
        name: Joi.string().min(2).optional().messages({
          "string.empty": "Resource name is required",
          "string.min": "Resource name must be at least 2 characters",
        }),
        cost: Joi.number().greater(0).optional().messages({
          "number.base": "Cost must be a number",
          "number.greater": "Cost must be greater than 0",
          "any.required": "Cost is required",
        }),
      })
    )
    .min(1)
    .messages({
      "array.min": "At least one resource must be provided",
    }),

  message: Joi.string().min(10).max(500).required().messages({
    "string.empty": "Message is required",
    "string.min": "Message must be at least 10 characters long",
    "string.max": "Message cannot exceed 500 characters",
  }),
});

module.exports = complaintValidationSchema;
