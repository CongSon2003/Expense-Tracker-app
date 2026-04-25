import axios, {
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from "axios";
import {
  getAccessTokenFromLocalStorage,
  removeTokensFromLocalStorage,
  setAccessTokenToLocalStorage,
  setRefreshTokenToLocalStorage,
} from "./lib/jwt";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASEURL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// request interceptor
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const accessToken = getAccessTokenFromLocalStorage();

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    const url = response.config.url ?? "";
    console.log("URL:", url);

    if (url.includes("/api/user/login")) {
      const { accessToken, refreshToken } = response.data.data;

      setAccessTokenToLocalStorage(accessToken);
      setRefreshTokenToLocalStorage(refreshToken);
    } else if (url.includes("/api/user/logout")) {
      removeTokensFromLocalStorage();
    }

    return response;
  },
  (error) => Promise.reject(error),
);

export default axiosInstance;
