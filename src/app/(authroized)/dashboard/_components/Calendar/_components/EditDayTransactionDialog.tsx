"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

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
import { useQuery } from "@tanstack/react-query";
import { TransactionsApi } from "@/infra/api/transactions/api";
import { TransactionType } from "@/domain/transaction/type";
import { queryClient } from "@/app/layout";

const FormSchema = z.object({
  category: z.string().min(1, {
    message: "카테고리를 입력해 주세요.",
  }),
  type: z.enum(TransactionType),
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

type EditDayTransactionDialogProps = {
  open: boolean;
  onClose: () => void;
  transactionId: number;
  transactionDate: string;
};

/**
 * 거래내역 수정 모달
 */
export const EditDayTransactionDialog = ({
  open,
  onClose,
  transactionId,
  transactionDate,
}: EditDayTransactionDialogProps) => {
  const { data } = useQuery({
    queryKey: ["transactions", transactionId],
    queryFn: () => TransactionsApi.getTransaction(+transactionId),
  });

  const formMethods = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      type: TransactionType.INCOME,
      category: "",
      amount: 0,
      memo: "",
    },
  });

  useEffect(() => {
    if (!data) {
      return;
    }

    formMethods.reset({
      type: data?.type as TransactionType,
      category: data?.category,
      amount: data?.amount,
      memo: data?.memo,
    });
  }, [open, data, formMethods]);

  const _handleSubmit = async (values: FormValues) => {
    try {
      await TransactionsApi.updateTransaction(+transactionId, {
        date: transactionDate,
        category: values.category,
        type: values.type,
        amount: values.amount,
        description: values.memo,
      });

      alert("거래내역 수정에 성공했습니다.");
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      onClose();
    } catch (error) {
      console.error(error);
      alert("거래내역 수정에 실패했습니다.");
    }
  };

  const handleDelete = async () => {
    if (!confirm("정말 거래내역을 삭제하시겠습니까?")) {
      return;
    }

    try {
      await TransactionsApi.deleteTransaction(+transactionId);

      alert("거래내역 삭제에 성공했습니다.");
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      onClose();
    } catch (error) {
      console.error(error);
      alert("거래내역 삭제에 실패했습니다.");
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
      <div className="flex h-full w-full overflow-auto">
        <div className="flex h-fit w-[600px] flex-col px-6 pt-4 pb-10">
          <div className="border-ods__border sticky top-0 z-10 mb-8 flex items-center justify-between border-b bg-white py-4">
            <Typography variant="h6" className="font-semibold text-gray-600">
              거래내역 수정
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
              <Typography variant="body2" className="font-medium text-gray-500">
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
              defaultValue={formMethods.getValues("category")}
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
              defaultValue={formMethods.getValues("amount")}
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
              defaultValue={formMethods.getValues("memo")}
              {...formMethods.register("memo")}
            />

            <div className="flex gap-2 pt-2">
              <Button
                fullWidth
                type="button"
                variant="outlined"
                color="error"
                size="large"
                onClick={handleDelete}
              >
                삭제
              </Button>
              <Button
                fullWidth
                type="submit"
                variant="contained"
                size="large"
                disabled={!formMethods.formState.isValid}
              >
                수정
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Dialog>
  );
};
