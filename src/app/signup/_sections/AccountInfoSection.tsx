"use client";

import { Controller, useFormContext } from "react-hook-form";

import type { FormSchema } from "@/app/signup/page";
import { PasswordTextField } from "@/ui/mui/components/PasswordTextField";
import { RhfTextField } from "@/ui/mui/components/RhfTextField";
import { Typography } from "@mui/material";

/**
 * 계정 정보 섹션
 */
export const SignupPage__AccountInfoSection = () => {
  const { control, trigger } = useFormContext<FormSchema>();

  return (
    <section className="flex flex-col gap-2">
      <Typography variant="subtitle1" className="font-bold text-gray-700">
        계정 정보
      </Typography>

      <div className="flex flex-col gap-8">
        <RhfTextField name="email" label="이메일" type="email" />

        <div className="flex flex-col gap-4">
          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <PasswordTextField
                {...field}
                label="비밀번호"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                onChange={(event) => {
                  field.onChange(event);
                  void trigger(["password", "passwordConfirm"]);
                }}
              />
            )}
          />
          <Controller
            name="passwordConfirm"
            control={control}
            render={({ field, fieldState }) => (
              <PasswordTextField
                {...field}
                label="비밀번호 확인"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              />
            )}
          />
        </div>
      </div>
    </section>
  );
};
