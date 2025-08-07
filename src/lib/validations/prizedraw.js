import joi from "joi";

export const generateWinnersSchema = joi.object({
  jwt: joi.string().required(),
  startDate: joi.date().required(),
  endDate: joi.date().required(),
  winners: joi.number().integer().greater(0).required(),
  weekNo: joi.number().integer().greater(0).required(),
  type: joi.string().valid("weekly", "monthly"),
  csvFile: joi.required(),
});
