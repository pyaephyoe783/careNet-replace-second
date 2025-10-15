import axios, { AxiosInstance, InternalAxiosRequestConfig } from "axios";

import { authStore } from "../store/auth-result.store";
import { refreshToken } from "./anonymous/client";

export const anonymousClient = () => {
  return axios.create({
    // baseURL: 'http://10.10.2.137:8080/anonymous',
    baseURL: "http://localhost:8080/anonymous",
    timeout: 10000
    // headers: {
    //   "Content-Type": "application/json",
    // },
  });
};

export function securedClient(): AxiosInstance {
  const instance = axios.create({
    // baseURL: "http://10.10.2.137:8080",
    baseURL: "http://localhost:8080",
    timeout: 5000,
  });

  instance.interceptors.request.use(
    (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
      const { auth } = authStore.getState();

      config.headers = config.headers ?? {} as any;

      if (auth?.accessToken) {
        config.headers["Authorization"] = `Bearer ${auth.accessToken}`;
      }

      return config;
    }
  );

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      const { auth, setAuth } = authStore.getState();

      if (error.response?.status === 408 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          const refreshResult = await refreshToken(auth?.refreshToken || "");
          if (refreshResult) {
            setAuth(refreshResult);

            originalRequest.headers["Authorization"] = `Bearer ${refreshResult.accessToken}`;
            return instance(originalRequest);
          }
        } catch (refreshErr) {
          console.error("Token refresh failed:", refreshErr);
        }
      }

      return Promise.reject(error);
    }
  );

  return instance;
}
