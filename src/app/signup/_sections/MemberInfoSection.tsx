"use client";

import { RhfTextField } from "@/ui/mui/components/RhfTextField";
import { Typography } from "@mui/material";

/**
 * 개인 정보 섹션
 */
export const SignupPage__MemberInfoSection = () => {
  return (
    <section className="flex flex-col gap-2">
      <Typography variant="subtitle1" className="font-bold text-gray-700">
        개인 정보
      </Typography>

      <div className="flex flex-col gap-4">
        <RhfTextField name="name" label="이름" />
        <RhfTextField name="phone" label="전화번호" type="tel" />
      </div>
    </section>
  );
};
