import Joi from "joi";

export const createUserSchema = Joi.object({
  name: Joi.string().min(2).max(200).required()
});
