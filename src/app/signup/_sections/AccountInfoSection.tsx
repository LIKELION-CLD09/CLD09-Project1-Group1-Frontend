"use client";

import { useFormContext } from "react-hook-form";

import type { FormSchema } from "@/app/signup/page";
import { PasswordTextField } from "@/mui/components/PasswordTextField";
import { TextField, Typography } from "@mui/material";

/**
 * 계정 정보 섹션
 */
export const SignupPage__AccountInfoSection = () => {
  const { formState, getValues, setValue } = useFormContext<FormSchema>();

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
          value={getValues("email")}
          onChange={(event) => {
            const value = event.target.value;
            setValue("email", value, {
              shouldValidate: true,
              shouldDirty: true,
            });
          }}
        />

        <div className="flex flex-col gap-4">
          <PasswordTextField
            label="비밀번호"
            error={!!formState.errors.password}
            helperText={formState.errors.password?.message}
            value={getValues("password")}
            onChange={(event) => {
              const value = event.target.value;
              setValue("password", value, {
                shouldValidate: true,
                shouldDirty: true,
              });
            }}
          />
          <PasswordTextField
            label="비밀번호 확인"
            error={!!formState.errors.passwordConfirm}
            helperText={formState.errors.passwordConfirm?.message}
            value={getValues("passwordConfirm")}
            onChange={(event) => {
              const value = event.target.value;
              setValue("passwordConfirm", value, {
                shouldValidate: true,
                shouldDirty: true,
              });
            }}
          />
        </div>
      </div>
    </section>
  );
};
