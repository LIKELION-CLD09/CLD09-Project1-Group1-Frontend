/**
 * 공통 응답 타입
 */
export type ApiResponse<T> = {
  /**
   * 요청 성공 여부
   */
  success: boolean;
  /**
   * 응답 코드
   */
  code: string;
  /**
   * 응답 메시지
   */
  message: string;
  /**
   * 응답 데이터
   */
  data: T;
  /**
   * 응답 시간
   */
  timestamp: string;
};
