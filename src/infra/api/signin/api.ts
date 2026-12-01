import { ApiResponse } from "@/infra/base/api-response";

import { axiosClient } from "../../base/client/client";

type SigninRequest = {
  email: string;
  password: string;
};

type SigninResponse = {
  accessToken: string;
  refreshToken: string;
};

export class SigninApi {
  /**
   * 로그인
   */
  static async signin(request: SigninRequest) {
    const response = await axiosClient.post<ApiResponse<SigninResponse>>(
      "/api/auth/login",
      request,
    );

    return response.data.data;
  }
}
