import { RefreshTokenApi } from "@/infra/api/refresh-token/api";

/**
 * 토큰 갱신 서비스
 */
export class TokenRefreshService {
  /**
   * 토큰 갱신
   */
  static async refreshToken() {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) {
      return;
    }

    const response = await RefreshTokenApi.refreshToken(refreshToken);

    localStorage.setItem("accessToken", response.accessToken);
    localStorage.setItem("refreshToken", response.refreshToken);

    return {
      accessToken: response.accessToken,
      refreshToken: response.refreshToken,
    };
  }
}
