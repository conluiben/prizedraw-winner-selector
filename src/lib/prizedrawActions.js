"use server";
import { apiEndpoints, axInstance } from "./axios.config";
import { generateWinnersSchema } from "./validations/prizedraw";

export async function generateWinners(prevState, formData) {
  const authToken = formData.get("jwt");
  if (!authToken) {
    return {
      error: "Authentication required",
    };
  }

  const formDataObject = Object.fromEntries(formData.entries());

  // input validation
  const validatedFields = generateWinnersSchema.validate(formDataObject, {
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
      values: formDataObject,
    };
  }

  try {
    const response = await axInstance.post(
      apiEndpoints.generateWinners,
      formData,
      {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      }
    );
    console.log(response?.data);
    return {
      success: true,
      winners: response?.data.randomRows,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "Something went wrong. Please try again.",
      values: formDataObject,
    };
  }
}

export async function getListOfWinners(jwt) {
  if (!jwt) {
    return {
      error: "Authentication required",
    };
  }
  try {
    axInstance.defaults.headers.common["Authorization"] = `Bearer ${jwt}`;
    const response = await axInstance.get(apiEndpoints.getWinners);
    return {
      success: true,
      winners: response?.data.winners,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      error,
    };
  }
}
