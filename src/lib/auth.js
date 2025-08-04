"use server";

import { redirect } from "next/navigation";
import { loginSchema, signupSchema } from "./validations/auth";

export async function signup(prevState, formData) {
  const validatedFields = signupSchema.validate(
    {
      email: formData.get("email"),
      fname: formData.get("fname"),
      lname: formData.get("lname"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    },
    { abortEarly: false }
  );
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
      values: {
        email: formData.get("email"),
        fname: formData.get("fname"),
        lname: formData.get("lname"),
        password: formData.get("password"),
        confirmPassword: formData.get("confirmPassword"),
      },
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
      values: {
        email: formData.get("email"),
        password: formData.get("password"),
      },
    };
  }
  redirect(
    "/login?status=newSignUp&email=" + encodeURIComponent(formData.get("email"))
  );
}

export async function login(prevState, formData) {
  const validatedFields = loginSchema.validate(
    {
      email: formData.get("email"),
      password: formData.get("password"),
    },
    { abortEarly: false }
  );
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
      values: {
        email: formData.get("email"),
        password: formData.get("password"),
      },
    };
  }
  try {
    // TODO: insert code to log the user into their account
    // redirect user to dashboard page
    // TODO: save session variables
  } catch (error) {
    // console.log(error);
    return {
      errors: {
        general: ["Something went wrong... please try again!", error.message],
      },
      values: {
        email: formData.get("email"),
        password: formData.get("password"),
      },
    };
  }
  redirect("/");
}
