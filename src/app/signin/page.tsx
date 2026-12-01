"use client";

import Link from "next/link";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { PasswordTextField } from "@/mui/components/PasswordTextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, TextField, Typography } from "@mui/material";
import { SigninApi } from "@/infra/api/signin/api";
import { useRouter } from "next/navigation";
import { LogoWithDesc } from "@/ui/components/Logo";

const formSchema = z.object({
  email: z.email({
    message: "이메일 형식이 올바르지 않습니다.",
  }),
  password: z.string(),
});
type FormSchema = z.infer<typeof formSchema>;

export default function Page() {
  const router = useRouter();

  const formMethods = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: FormSchema) => {
    try {
      const res = await SigninApi.signin({
        email: data.email,
        password: data.password,
      });

      alert(JSON.stringify(res));

      localStorage.setItem("accessToken", res.accessToken);
      localStorage.setItem("refreshToken", res.refreshToken);

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("로그인에 실패했습니다.");
    }
  };

  return (
    <FormProvider {...formMethods}>
      <div className="flex h-screen items-center justify-center">
        <div className="flex h-full w-full items-center justify-center">
          <div className="flex h-fit w-full max-w-[400px] flex-col gap-10">
            <div className="flex flex-col gap-10">
              <div className="flex justify-center">
                <LogoWithDesc />
              </div>

              <div className="flex flex-col gap-4">
                <TextField
                  label="이메일"
                  type="email"
                  error={!!formMethods.formState.errors.email}
                  helperText={formMethods.formState.errors.email?.message}
                  {...formMethods.register("email")}
                />
                <PasswordTextField
                  label="비밀번호"
                  error={!!formMethods.formState.errors.password}
                  helperText={formMethods.formState.errors.password?.message}
                  {...formMethods.register("password")}
                />
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <Button
                variant="contained"
                size="large"
                type="button"
                disabled={!formMethods.formState.isValid}
                onClick={formMethods.handleSubmit(onSubmit)}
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
    </FormProvider>
  );
}
