import axios from "axios";
import { AxiosClient__TokenRefreshHandler } from "./token-refresh-handler";

export const axiosClient = axios.create({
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
axiosClient.interceptors.response.use(async (response) => {
  /**
   * 토큰 만료시, 토큰 갱신 후 재시도
   */
  if (response.data.code === "A004") {
    return AxiosClient__TokenRefreshHandler.handleTokenRefresh(response);
  }

  return response;
});
