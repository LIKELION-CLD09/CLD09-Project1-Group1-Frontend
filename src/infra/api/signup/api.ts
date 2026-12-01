import { axiosClient } from "../../client/client";

type SignupRequest = {
  email: string;
  password: string;
  memberName: string;
  phone: string;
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
      "/api/v1/signup",
      request,
    );

    return response.data;
  }
}
