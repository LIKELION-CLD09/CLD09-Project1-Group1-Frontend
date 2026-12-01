import { ApiResponse } from "@/infra/base/api-response";

import { axiosClient } from "../../base/client/client";

type RefreshTokenResponse = {
  accessToken: string;
  refreshToken: string;
};

export class RefreshTokenApi {
  /**
   * 토큰 갱신
   */
  static async refreshToken(refreshToken: string) {
    const response = await axiosClient.post<ApiResponse<RefreshTokenResponse>>(
      "/api/auth/refresh",
      { refreshToken },
    );

    return response.data.data;
  }
}
