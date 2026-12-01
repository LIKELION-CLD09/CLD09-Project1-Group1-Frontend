"use client";

import { useFormContext } from "react-hook-form";

import type { FormSchema } from "@/app/signup/page";
import { PasswordTextField } from "@/ui/mui/components/PasswordTextField";
import { TextField, Typography } from "@mui/material";

/**
 * 계정 정보 섹션
 */
export const SignupPage__AccountInfoSection = () => {
  const { formState, register, trigger } = useFormContext<FormSchema>();

  return (
    <section className="flex flex-col gap-2">
      <Typography variant="subtitle1" className="font-bold text-gray-700">
        계정 정보
      </Typography>

      <div className="flex flex-col gap-8">
        <TextField
          label="이메일"
          type="email"
          error={!!formState.errors.email}
          helperText={formState.errors.email?.message}
          {...register("email")}
        />

        <div className="flex flex-col gap-4">
          <PasswordTextField
            label="비밀번호"
            error={!!formState.errors.password}
            helperText={formState.errors.password?.message}
            {...register("password", {
              onChange: () => {
                void trigger(["password", "passwordConfirm"]);
              },
            })}
          />
          <PasswordTextField
            label="비밀번호 확인"
            error={!!formState.errors.passwordConfirm}
            helperText={formState.errors.passwordConfirm?.message}
            {...register("passwordConfirm")}
          />
        </div>
      </div>
    </section>
  );
};
