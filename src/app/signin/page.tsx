"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { PasswordTextField } from "@/mui/components/PasswordTextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextField, Typography } from "@mui/material";

const formSchema = z.object({
  email: z.email({
    message: "이메일 형식이 올바르지 않습니다.",
  }),
  password: z.string().min(8, {
    message: "비밀번호는 8자 이상이어야 합니다.",
  }),
});
type FormSchema = z.infer<typeof formSchema>;

export default function Page() {
  const { formState, getValues, setValue, handleSubmit } = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: FormSchema) => {
    // TODO: 로그인 처리
    alert(`
TODO: 로그인 처리
email: ${data.email}
password: ${data.password}
    `);
  };

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex h-full w-full items-center justify-center">
        <div className="flex h-fit w-full max-w-[400px] flex-col gap-10">
          <div className="flex flex-col gap-10">
            <Typography
              variant="h3"
              className="text-center font-bold text-gray-800"
            >
              LOGO
            </Typography>

            <div className="flex flex-col gap-4">
              <TextField
                label="이메일"
                type="email"
                error={!!formState.errors.email}
                helperText={formState.errors.email?.message}
                value={getValues("email")}
                onChange={(event) => {
                  setValue("email", event.target.value, {
                    shouldValidate: true,
                    shouldDirty: true,
                  });
                }}
              />
              <PasswordTextField
                label="비밀번호"
                error={!!formState.errors.password}
                helperText={formState.errors.password?.message}
                value={getValues("password")}
                onChange={(event) => {
                  setValue("password", event.target.value, {
                    shouldValidate: true,
                    shouldDirty: true,
                  });
                }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <Button
              variant="contained"
              size="large"
              type="button"
              disabled={!formState.isValid}
              onClick={handleSubmit(onSubmit)}
            >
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
    </div>
  );
}
