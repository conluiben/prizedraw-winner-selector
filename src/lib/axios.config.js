import axios from "axios";

export const apiEndpoints = {
  login: "/auth/login",
  getWinners: "/prizedraw",
  generateWinners: "/prizedraw/generate-winners",
};

export const axInstance = axios.create({
  baseURL: process.env.SERVER_URL,
});

const customError = (message, axiosError) => {
  const newError = new Error(message);
  newError.original = axiosError;
  return newError;
};

axInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { config, response, message } = error;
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
