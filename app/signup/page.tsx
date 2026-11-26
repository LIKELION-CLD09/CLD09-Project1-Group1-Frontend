import { PasswordTextField } from "@/src/mui/components/PasswordTextField";
import { Button, TextField, Typography } from "@mui/material";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex w-full max-w-[400px] flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Typography
            variant="h4"
            className="text-center leading-normal font-bold whitespace-pre-line text-gray-800"
          >
            {"회원가입 하고\n자산관리를 시작해보세요"}
          </Typography>

          {/* 로그인 유도 */}
          <div className="flex items-center justify-center gap-1">
            <Typography
              variant="body1"
              className="text-center font-light text-gray-500"
            >
              이미 계정이 있으신가요?
            </Typography>

            <Link href="/signin">
              <Button
                variant="text"
                size="small"
                className="text-sm font-semibold underline"
              >
                <span className="font-semibold">로그인하기</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-12">
          {/* 계정 정보 */}
          <section className="flex flex-col gap-2">
            <Typography variant="subtitle1" className="font-bold text-gray-700">
              계정 정보
            </Typography>

            <div className="flex flex-col gap-8">
              <TextField label="이메일" type="email" />

              <div className="flex flex-col gap-4">
                <PasswordTextField label="비밀번호" />
                <PasswordTextField label="비밀번호 확인" />
              </div>
            </div>
          </section>

          {/* 개인 정보 */}
          <div className="flex flex-col gap-10">
            <section className="flex flex-col gap-2">
              <Typography
                variant="subtitle1"
                className="font-bold text-gray-700"
              >
                개인 정보
              </Typography>

              <div className="flex flex-col gap-4">
                <TextField label="이름" />
                <TextField label="전화번호" type="tel" />
              </div>
            </section>

            <Button variant="contained" size="large">
              가입 완료
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
