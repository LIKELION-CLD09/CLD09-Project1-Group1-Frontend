import axios, { type AxiosError } from "axios";

import { AxiosClient__TokenRefreshHandler } from "./token-refresh-handler";
import { ApiResponse } from "../api-response";

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

/**
 * 요청 인터셉터
 */
axiosClient.interceptors.request.use((config) => {
  if (typeof window === "undefined") {
    return config;
  }

  const accessToken = localStorage.getItem("accessToken");
  if (!accessToken) {
    return config;
  }

  config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

/**
 * 응답 인터셉터
 */
axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiResponse<unknown>>) => {
    const failedResponse = error.response;
    const errorCode = failedResponse?.data?.code ?? null;

    const isExpiredTokenResponse = errorCode === "A004";

    if (isExpiredTokenResponse) {
      return AxiosClient__TokenRefreshHandler.handleTokenRefresh(
        failedResponse!,
      );
    }

    return Promise.reject(error);
  },
);

export { axiosClient };
