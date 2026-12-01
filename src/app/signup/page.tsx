"use client";

import { useRouter } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { SignupPage__AccountInfoSection } from "@/app/signup/_sections/AccountInfoSection";
import { SignupPage__Header } from "@/app/signup/_sections/Header";
import { SignupPage__MemberInfoSection } from "@/app/signup/_sections/MemberInfoSection";
import { SignupApi } from "@/infra/api/signup/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@mui/material";

const formSchema = z
  .object({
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
  })
  .refine((values) => values.password === values.passwordConfirm, {
    message: "비밀번호가 일치하지 않습니다.",
    path: ["passwordConfirm"],
  });
export type FormSchema = z.infer<typeof formSchema>;

/**
 * 회원가입 페이지
 */
export default function Page() {
  const router = useRouter();

  const formMethods = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      passwordConfirm: "",
      name: "",
      phone: "",
    },
  });

  const handleSubmit = async (data: FormSchema) => {
    try {
      // 01012341234 -> 010-1234-1234
      const formattedPhone = data.phone.replace(
        /(\d{3})(\d{4})(\d{4})/,
        "$1-$2-$3",
      );

      await SignupApi.signup({
        email: data.email,
        password: data.password,
        name: data.name,
        phoneNumber: formattedPhone,
      });

      alert("회원가입에 성공했습니다.");
      router.push("/signin");
    } catch (error) {
      console.error(error);
      alert("회원가입에 실패했습니다.");
    }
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
