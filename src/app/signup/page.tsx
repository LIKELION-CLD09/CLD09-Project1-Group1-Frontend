"use client";

import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { SignupPage__AccountInfoSection } from "@/app/signup/_sections/AccountInfoSection";
import { SignupPage__Header } from "@/app/signup/_sections/Header";
import { SignupPage__MemberInfoSection } from "@/app/signup/_sections/MemberInfoSection";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@mui/material";

const formSchema = z.object({
  email: z.email({
    message: "이메일 형식이 올바르지 않습니다.",
  }),
  password: z.string().min(8, {
    message: "비밀번호는 8자 이상이어야 합니다.",
  }),
  passwordConfirm: z.string().min(8, {
    message: "비밀번호는 8자 이상이어야 합니다.",
  }),
  name: z.string().min(2, {
    message: "이름은 2자 이상이어야 합니다.",
  }),
  phone: z.string().regex(/^010\d{4}\d{4}$/, {
    message: "전화번호 형식이 올바르지 않습니다. (예: 01012345678)",
  }),
});

export type FormSchema = z.infer<typeof formSchema>;

export default function Page() {
  const formMethods = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      passwordConfirm: "",
      name: "",
      phone: "",
    },
  });

  const handleSubmit = (data: FormSchema) => {
    // TODO: 회원가입 처리

    alert(`
TODO: 회원가입 처리
email: ${data.email}
password: ${data.password}
passwordConfirm: ${data.passwordConfirm}
name: ${data.name}
phone: ${data.phone}
      `);
  };

  return (
    <FormProvider {...formMethods}>
      <div className="flex h-screen items-center justify-center">
        <div className="flex h-full w-full justify-center overflow-auto pt-20 pb-12">
          <div className="flex h-fit w-full max-w-[400px] flex-col gap-8">
            <SignupPage__Header />

            {/* Form */}
            <div className="flex flex-col gap-12">
              {/* 계정 정보 */}
              <SignupPage__AccountInfoSection />

              <div className="flex flex-col gap-10">
                {/* 개인 정보 */}
                <SignupPage__MemberInfoSection />

                <Button
                  variant="contained"
                  size="large"
                  type="button"
                  disabled={!formMethods.formState.isValid}
                  onClick={formMethods.handleSubmit(handleSubmit)}
                >
                  가입 완료
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FormProvider>
  );
}
