"use client";

import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";

import { TransactionType } from "@/domain/transaction/type";
import { TransactionsApi } from "@/infra/api/transactions/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { Close } from "@mui/icons-material";
import {
  Button,
  Dialog,
  IconButton,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { queryClient } from "@/app/layout";

const FormSchema = z.object({
  category: z.string().min(1, {
    message: "카테고리를 입력해 주세요.",
  }),
  type: z.enum([TransactionType.INCOME, TransactionType.EXPENSES]),
  amount: z
    .number({
      error: "금액을 입력해 주세요.",
    })
    .int()
    .positive({
      message: "금액은 1원 이상이어야 합니다.",
    }),
  memo: z.string(),
});
type FormValues = z.infer<typeof FormSchema>;

type CreateDayTransactionDialogProps = {
  open: boolean;
  onClose: () => void;
  transactionDate: string;
};

/**
 * 거래내역 생성 모달
 */
export const CreateDayTransactionDialog = ({
  open,
  onClose,
  transactionDate,
}: CreateDayTransactionDialogProps) => {
  const formMethods = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      category: "",
      type: TransactionType.INCOME,
      amount: 0,
      memo: "",
    },
  });

  const _handleSubmit = async (values: FormValues) => {
    try {
      await TransactionsApi.createTransaction({
        date: transactionDate,
        category: values.category,
        type: values.type,
        amount: values.amount,
        description: values.memo,
      });

      alert("거래내역 생성에 성공했습니다.");
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      onClose();
    } catch (error) {
      console.error(error);
      alert("거래내역 생성에 실패했습니다.");
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            borderRadius: "20px",
            maxWidth: "100%",
          },
        },
      }}
    >
      <FormProvider {...formMethods}>
        <div className="flex h-full w-full overflow-auto">
          <div className="flex h-fit w-[600px] flex-col px-6 pt-4 pb-10">
            <div className="border-ods__border sticky top-0 z-10 mb-8 flex items-center justify-between border-b bg-white py-4">
              <Typography variant="h6" className="font-semibold text-gray-600">
                거래내역 생성
              </Typography>

              <IconButton onClick={onClose}>
                <Close />
              </IconButton>
            </div>

            <form
              className="flex flex-col gap-6"
              onSubmit={formMethods.handleSubmit(_handleSubmit)}
            >
              <TextField
                fullWidth
                label="날짜"
                disabled
                value={transactionDate}
              />

              <div className="flex flex-col gap-1">
                <Typography
                  variant="body2"
                  className="font-medium text-gray-500"
                >
                  타입
                </Typography>

                <ToggleButtonGroup
                  color="primary"
                  fullWidth
                  exclusive
                  value={formMethods.getValues("type")}
                  onChange={(_event, next) => {
                    if (next) {
                      formMethods.setValue("type", next, {
                        shouldValidate: true,
                        shouldDirty: true,
                      });
                    }
                  }}
                >
                  <ToggleButton value={TransactionType.INCOME} fullWidth>
                    수입
                  </ToggleButton>
                  <ToggleButton value={TransactionType.EXPENSES} fullWidth>
                    지출
                  </ToggleButton>
                </ToggleButtonGroup>
              </div>

              <TextField
                fullWidth
                label="카테고리"
                error={!!formMethods.formState.errors.category}
                helperText={formMethods.formState.errors.category?.message}
                {...formMethods.register("category")}
              />

              <TextField
                fullWidth
                label="금액 (원)"
                type="number"
                error={!!formMethods.formState.errors.amount}
                helperText={formMethods.formState.errors.amount?.message}
                slotProps={{
                  htmlInput: { min: 1, step: 1, inputMode: "numeric" },
                }}
                {...formMethods.register("amount", { valueAsNumber: true })}
              />

              <TextField
                fullWidth
                label="메모"
                multiline
                minRows={3}
                maxRows={3}
                error={!!formMethods.formState.errors.memo}
                helperText={formMethods.formState.errors.memo?.message}
                {...formMethods.register("memo")}
              />

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={!formMethods.formState.isValid}
                >
                  생성
                </Button>
              </div>
            </form>
          </div>
        </div>
      </FormProvider>
    </Dialog>
  );
};
