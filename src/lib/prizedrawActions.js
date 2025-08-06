"use server";

import { apiEndpoints, axInstance } from "./axios.config";

export async function generateWinners(jwt) {
  if (!jwt) {
    return {
      error: "Authentication required",
    };
  }
  try {
    const response = axInstance.get(apiEndpoints.getWinners);
    console.log(response?.data);
    return {
      success: true,
      winners: response?.data,
    };
  } catch (error) {
    console.error(error);
    return {
      error: "Something went wrong. Please try again.",
    };
  }
}
