"use server";
import { apiEndpoints, axInstance } from "./axios.config";

export async function generateWinners(jwt) {
  if (!jwt) {
    return {
      error: "Authentication required",
    };
  }
  try {
    const response = await axInstance.get(apiEndpoints.generateWinners);
    console.log(response?.data);
    return {
      success: true,
      winners: response?.data,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      error: "Something went wrong. Please try again.",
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
