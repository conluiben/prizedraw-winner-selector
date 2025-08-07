import { getLocalStorageItem } from "@/app/utils/storageUtils";
import axios from "axios";
import Joi from "joi";

export const apiEndpoints = {
  login: "/auth/login",
  getWinners: "/prizedraw",
  generateWinners: "/prizedraw/generate-winners",
};

export const axInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
});

const customError = (message, axiosError) => {
  const newError = new Error(message);
  newError.original = axiosError;
  return newError;
};

axInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { status } = error.response;

    switch (status) {
      case 400:
        return Promise.reject(customError("Log in failed.", error));
      case 401:
        return Promise.reject(
          customError("Session expired. Please log in again.", error)
        );
      case 404:
        return Promise.reject(customError("Server is offline.", error));
      default:
        return Promise.reject(customError("An unknown error occurred", error));
    }
  }
);
