import DOMPurify from "dompurify";

const env = process.env.NODE_ENV ?? "development";

export const setLocalStorageItem = (key, value) => {
  localStorage.setItem(`APP_${env}_${key}`, JSON.stringify(value));
};

export const getLocalStorageItem = (key) => {
  const item = localStorage.getItem(`APP_${env}_${key}`);
  return item ? DOMPurify.sanitize(JSON.parse(item)) : null;
};

export const removeLocalStorageItem = (key) => {
  localStorage.removeItem(`APP_${env}_${key}`);
};
