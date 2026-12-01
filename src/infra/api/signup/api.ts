import { axiosClient } from "../../base/client/client";

type SignupRequest = {
  email: string;
  password: string;
  name: string;
  phoneNumber: string;
};

type SignupResponse = {
  userId: number;
};

export class SignupApi {
  /**
   * 회원가입
   */
  static async signup(request: SignupRequest) {
    const response = await axiosClient.post<SignupResponse>(
      "/api/auth/signup",
      request,
    );

    return response.data;
  }
}
