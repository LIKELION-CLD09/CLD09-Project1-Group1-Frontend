import { PasswordTextField } from "@/src/mui/components/PasswordTextField";
import { Button, TextField, Typography } from "@mui/material";
import Link from "next/link";

export default function Page() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex w-full max-w-[400px] flex-col gap-10">
        <div className="flex flex-col gap-10">
          <Typography
            variant="h3"
            className="text-center font-bold text-gray-800"
          >
            LOGO
          </Typography>

          {/* Form */}
          <div className="flex flex-col gap-4">
            <TextField label="이메일" type="email" />
            <PasswordTextField label="비밀번호" />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Button variant="contained" size="large">
            로그인
          </Button>

          <div className="flex items-center justify-center gap-1">
            <Typography
              variant="body1"
              className="text-center font-light text-gray-500"
            >
              아직 회원이 아니신가요?
            </Typography>

            <Link href="/signup">
              <Button variant="text" className="font-semibold underline">
                <span className="font-semibold">회원가입</span>
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
