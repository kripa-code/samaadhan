import Joi from "joi";

export const postSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().required(),
  location: Joi.object({
    lat: Joi.number().required(),
    lng: Joi.number().required(),
    address: Joi.string().required()
  }).required()
});