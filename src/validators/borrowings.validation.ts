import Joi from "joi";

export const returnSchema = Joi.object({
  score: Joi.number().integer().min(1).max(10).required()
});
