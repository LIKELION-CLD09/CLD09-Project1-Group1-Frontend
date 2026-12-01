import { axiosClient } from "../../client/client";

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
    const response = await axiosClient.post<SigninResponse>(
      "/api/v1/signin",
      request,
    );

    return response.data;
  }
}
