import { overlay } from "overlay-kit";

import {
  TransactionType,
  TransactionTypeHelper,
} from "@/domain/transaction/type";
import { TransactionsApi } from "@/infra/api/transactions/api";
import { TableBody } from "@/ui/components/Table/parts/TableBody";
import { TableCell } from "@/ui/components/Table/parts/TableCell";
import { TableContainer } from "@/ui/components/Table/parts/TableContainer";
import { TableHeader } from "@/ui/components/Table/parts/TableHeader";
import { TableHeaderCell } from "@/ui/components/Table/parts/TableHeaderCell";
import { TableRow } from "@/ui/components/Table/parts/TableRow";
import { Close } from "@mui/icons-material";
import { Button, Dialog, IconButton, Table, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

import { CreateDayTransactionDialog } from "./CreateDayTransactionDialog";
import { EditDayTransactionDialog } from "./EditDayTransactionDialog";
import { formatDate } from "date-fns";

export type DayTransactionsDialogProps = {
  open: boolean;
  onClose: () => void;
  date: string;
};

/**
 * 일 거래내역 모달
 */
export const DayTransactionsDialog = ({
  open,
  onClose,
  date,
}: DayTransactionsDialogProps) => {
  const {
    transactions,
    totalTransactionCount,
    totalAmount,
    totalIncomeAmount,
    totalExpenseAmount,
    handleCreateDayTransaction,
    handleEditDayTransaction,
  } = useDayTransactionsDialog(date);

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
        <div className="flex h-fit w-200 flex-col px-6 pt-4 pb-10">
          <div className="border-ods__border sticky top-0 mb-6 flex items-center justify-between border-b bg-white py-4">
            <Typography variant="h6" className="font-semibold text-gray-600">
              {formatDate(date, "yyyy년 MM월 dd일")}
            </Typography>

            <IconButton onClick={onClose}>
              <Close />
            </IconButton>
          </div>

          <div className="flex flex-col gap-10">
            <section className="flex flex-col">
              <TableContainer>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHeaderCell className="flex-1">
                        총 거래건수 (건)
                      </TableHeaderCell>
                      <TableHeaderCell className="flex-1">
                        총 거래액 (원)
                      </TableHeaderCell>
                      <TableHeaderCell className="flex-1">
                        총 수입금액 (원)
                      </TableHeaderCell>
                      <TableHeaderCell className="flex-1">
                        총 지출금액 (원)
                      </TableHeaderCell>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    <TableRow hoverable={false} hasBorderBottom>
                      {/* 총 거래건수 */}
                      <TableCell className="flex-1 text-center">
                        {totalTransactionCount}
                      </TableCell>
                      {/* 총 거래액 */}
                      <TableCell className="flex-1 text-center">
                        {totalAmount.toLocaleString("ko-KR", {
                          maximumFractionDigits: 0,
                        })}
                      </TableCell>
                      {/* 총 수입금액 */}
                      <TableCell className="flex-1 text-center">
                        {totalIncomeAmount.toLocaleString("ko-KR", {
                          maximumFractionDigits: 0,
                        })}
                      </TableCell>
                      {/* 총 지출금액 */}
                      <TableCell className="flex-1 text-center">
                        {totalExpenseAmount > 0
                          ? `-${totalExpenseAmount.toLocaleString("ko-KR", {
                              maximumFractionDigits: 0,
                            })}`
                          : "0"}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </section>

            <section className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <Typography variant="h6" className="font-bold text-gray-600">
                  거래내역
                </Typography>

                <Button
                  variant="contained"
                  size="small"
                  color="primary"
                  onClick={handleCreateDayTransaction}
                >
                  거래내역 추가
                </Button>
              </div>

              <TableContainer>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHeaderCell className="w-20 text-center">
                        타입
                      </TableHeaderCell>
                      <TableHeaderCell className="w-40 text-center">
                        카테고리
                      </TableHeaderCell>
                      <TableHeaderCell className="w-30 text-right">
                        금액 (원)
                      </TableHeaderCell>
                      <TableHeaderCell className="flex-2 text-start">
                        메모
                      </TableHeaderCell>
                    </TableRow>
                  </TableHeader>

                  <TableBody>
                    {transactions.map((row) => (
                      <TableRow
                        key={row.id}
                        hasBorderBottom
                        className="cursor-pointer"
                        onClick={() => handleEditDayTransaction(row.id)}
                      >
                        <TableCell className="w-20 text-center">
                          {TransactionTypeHelper.toLabel(row.type)}
                        </TableCell>
                        <TableCell className="w-40 text-center">
                          {row.category}
                        </TableCell>
                        <TableCell className="w-30 text-right tabular-nums">
                          {row.type === TransactionType.INCOME
                            ? row.amount.toLocaleString("ko-KR", {
                                maximumFractionDigits: 0,
                              })
                            : `-${row.amount.toLocaleString("ko-KR", {
                                maximumFractionDigits: 0,
                              })}`}
                        </TableCell>
                        <TableCell className="flex-2 text-gray-500">
                          {row.memo}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </section>
          </div>
        </div>
      </div>
    </Dialog>
  );
};

export const useDayTransactionsDialog = (date: string) => {
  const { data } = useQuery({
    queryKey: ["transactions", date],
    queryFn: () =>
      TransactionsApi.searchTransactions({
        date,
      }),
  });
  const transactions = data || [];

  const handleCreateDayTransaction = () => {
    overlay.open(({ isOpen, close }) => (
      <CreateDayTransactionDialog
        open={isOpen}
        onClose={close}
        transactionDate={date}
      />
    ));
  };

  const handleEditDayTransaction = (transactionId: number) => {
    const transaction = transactions.find((it) => it.id === transactionId);
    if (!transaction) {
      return;
    }

    overlay.open(({ isOpen, close }) => (
      <EditDayTransactionDialog
        open={isOpen}
        onClose={close}
        transactionId={transactionId}
        transactionDate={date}
      />
    ));
  };

  const totalTransactionCount = transactions.length;
  const totalAmount = transactions.reduce(
    (acc, it) =>
      acc + (it.type === TransactionType.INCOME ? it.amount : -it.amount),
    0,
  );
  const totalIncomeAmount = transactions.reduce(
    (acc, it) => acc + (it.type === TransactionType.INCOME ? it.amount : 0),
    0,
  );
  const totalExpenseAmount = transactions.reduce(
    (acc, it) => acc + (it.type === TransactionType.EXPENSES ? it.amount : 0),
    0,
  );

  return {
    transactions,
    totalTransactionCount,
    totalAmount,
    totalIncomeAmount,
    totalExpenseAmount,
    handleCreateDayTransaction,
    handleEditDayTransaction,
  };
};
