"use server";

import { redirect } from "next/navigation";
import { loginSchema, signupSchema } from "./validations/auth";
import axios from "axios";
import { apiEndpoints, axInstance } from "./axios.config";

export async function signup(prevState, formData) {
  const validatedFields = signupSchema.validate(formData, {
    abortEarly: false,
  });
  if (validatedFields.error) {
    const inputErrors = {};
    validatedFields.error.details.forEach((aDetail) => {
      const inputFieldWithError = aDetail.path[0];
      if (!inputErrors[inputFieldWithError]) {
        inputErrors[inputFieldWithError] = [];
      }
      inputErrors[inputFieldWithError].push(aDetail.message);
    });
    return {
      errors: inputErrors,
      success: false,
      values: formData,
    };
  }
  try {
    // TODO: insert code to add newly registered user
    // redirect user to login page with pre-filled email and successful sign-up variable
  } catch (error) {
    return {
      errors: {
        general: ["Something went wrong... please try again!"],
      },
      values: formData,
    };
  }
  redirect(
    "/login?status=newSignUp&email=" + encodeURIComponent(formData["email"])
  );
}

export async function login(prevState, formData) {
  const validatedFields = loginSchema.validate(formData, { abortEarly: false });
  if (validatedFields.error) {
    console.log(validatedFields.error.details);
    const inputErrors = {};
    validatedFields.error.details.forEach((aDetail) => {
      const inputFieldWithError = aDetail.path[0];

      if (aDetail.type === "string.empty") {
        inputErrors[inputFieldWithError] = "Input must not be empty";
      } else {
        if (!inputErrors?.general) {
          inputErrors.general = "Invalid input";
        }
      }
    });
    return {
      errors: inputErrors,
      success: false,
      values: formData,
    };
  }
  try {
    const response = await axInstance.post(apiEndpoints.login, formData);
    console.log("response:", response.data);
    return { ...response.data, success: true };
  } catch (error) {
    const errorMessage = error.response?.data || error.message;
    console.log(error);
    return {
      errors: {
        general: errorMessage,
      },
      values: formData,
      success: false,
    };
  }
}
