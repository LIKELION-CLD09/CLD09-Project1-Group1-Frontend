import Link from "next/link";

import { Button, Typography } from "@mui/material";

/**
 * 헤더 섹션
 */
export function SignupPage__Header() {
  return (
    <section className="flex flex-col gap-4">
      <Typography
        variant="h4"
        className="text-center leading-normal font-bold whitespace-pre-line text-gray-800"
      >
        {"회원가입 하고\n자산관리를 시작해보세요"}
      </Typography>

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
    </section>
  );
}
