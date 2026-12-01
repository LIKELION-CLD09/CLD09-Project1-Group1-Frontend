import { AxiosResponse } from "axios";

import { TokenRefreshService } from "@/applications/TokenRefreshService";

import { axiosClient } from "./client";

/**
 * 토큰 갱신 Promise 전역 변수
 */
let refreshPromise: Promise<{
  accessToken: string;
  refreshToken: string;
} | null> | null = null;

/**
 * 토큰 갱신 핸들러
 */
export class AxiosClient__TokenRefreshHandler {
  /**
   * 토큰 갱신 핸들링
   */
  static async handleTokenRefresh(response: AxiosResponse) {
    /**
     * 이미 갱신 중인 Promise가 있다면 공유
     */
    if (!refreshPromise) {
      refreshPromise = TokenRefreshService.refreshToken()
        .then((res) => {
          if (!res) {
            return null;
          }

          return res;
        })
        .finally(() => {
          refreshPromise = null;
        });
    }

    // 기존 or 신규 갱신 Promise 처리
    const res = await refreshPromise;
    if (!res) {
      return response;
    }

    /**
     * 토큰 저장
     */
    localStorage.setItem("accessToken", res.accessToken);
    localStorage.setItem("refreshToken", res.refreshToken);

    // 헤더 토큰 갱신
    response.config.headers.Authorization = `Bearer ${res.accessToken}`;

    // 실패한 기존 요청 재실행
    return axiosClient(response.config);
  }
}
