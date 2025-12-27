import Joi from "joi";

export const createBookSchema = Joi.object({
  name: Joi.string().min(1).max(250).required()
});
