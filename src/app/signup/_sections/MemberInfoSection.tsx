"use client";

import { useFormContext } from "react-hook-form";

import type { FormSchema } from "@/app/signup/page";
import { TextField, Typography } from "@mui/material";

/**
 * 개인 정보 섹션
 */
export const SignupPage__MemberInfoSection = () => {
  const { formState, getValues, setValue } = useFormContext<FormSchema>();

  return (
    <section className="flex flex-col gap-2">
      <Typography variant="subtitle1" className="font-bold text-gray-700">
        개인 정보
      </Typography>

      <div className="flex flex-col gap-4">
        <TextField
          label="이름"
          error={!!formState.errors.name}
          helperText={formState.errors.name?.message}
          value={getValues("name")}
          onChange={(event) => {
            const value = event.target.value;
            setValue("name", value, {
              shouldValidate: true,
              shouldDirty: true,
            });
          }}
        />
        <TextField
          label="전화번호"
          type="tel"
          error={!!formState.errors.phone}
          helperText={formState.errors.phone?.message}
          value={getValues("phone")}
          onChange={(event) => {
            const value = event.target.value;
            setValue("phone", value, {
              shouldValidate: true,
              shouldDirty: true,
            });
          }}
        />
      </div>
    </section>
  );
};
