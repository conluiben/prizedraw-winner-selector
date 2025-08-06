import joi from "joi";

export const loginSchema = joi.object({
  email: joi.string().email().min(6).max(255).required(),
  password: joi.string().min(8).max(72).required(),
});
export const signupSchema = joi.object({
  email: joi.string().email().required(),
  fname: joi.string().alphanum().required(),
  lname: joi.string().alphanum().required(),
  password: joi.string().required(),
  confirmPassword: joi.string().valid(joi.ref("password")).required(),
});
