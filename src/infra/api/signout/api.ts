import { ApiResponse } from "@/infra/base/api-response";

import { axiosClient } from "../../base/client/client";

export class SignoutApi {
  /**
   * 로그아웃
   */
  static async signout(refreshToken: string) {
    const response = await axiosClient.post<ApiResponse<null>>(
      "/api/auth/logout",
      { refreshToken },
    );

    return response.data.data;
  }
}
