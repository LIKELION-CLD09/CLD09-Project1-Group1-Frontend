import { TableBody } from "@/ui/components/Table/parts/TableBody";
import { TableCell } from "@/ui/components/Table/parts/TableCell";
import { TableContainer } from "@/ui/components/Table/parts/TableContainer";
import { TableHeader } from "@/ui/components/Table/parts/TableHeader";
import { TableHeaderCell } from "@/ui/components/Table/parts/TableHeaderCell";
import { TableRow } from "@/ui/components/Table/parts/TableRow";
import { Close } from "@mui/icons-material";
import { Button, Dialog, IconButton, Table, Typography } from "@mui/material";
import { overlay } from "overlay-kit";
import { CreateDayTransactionDialog } from "./CreateDayTransactionDialog";
import { EditDayTransactionDialog } from "./EditDayTransactionDialog";

type TransactionType = "수입" | "지출";

type TransactionRow = {
  id: string;
  type: TransactionType;
  category: string;
  amount: number;
  memo: string;
};

const MOCK_TRANSACTIONS: TransactionRow[] = [
  {
    id: "1",
    type: "수입",
    category: "급여",
    amount: 3_200_000,
    memo: "11월 정기 급여",
  },
  {
    id: "2",
    type: "지출",
    category: "식비",
    amount: 18_500,
    memo: "점심 식사",
  },
  {
    id: "3",
    type: "지출",
    category: "교통",
    amount: 2_700,
    memo: "지하철 왕복",
  },
  {
    id: "4",
    type: "지출",
    category: "생활",
    amount: 42_300,
    memo: "마트 장보기",
  },
  {
    id: "5",
    type: "수입",
    category: "부수입",
    amount: 150_000,
    memo: "중고 판매",
  },
  {
    id: "6",
    type: "지출",
    category: "카페",
    amount: 5_800,
    memo: "아메리카노 2잔",
  },
  {
    id: "7",
    type: "지출",
    category: "통신",
    amount: 65_000,
    memo: "휴대폰 요금",
  },
  {
    id: "8",
    type: "지출",
    category: "구독",
    amount: 14_900,
    memo: "스트리밍 구독",
  },
  {
    id: "9",
    type: "수입",
    category: "이자",
    amount: 12_400,
    memo: "적금 이자",
  },
  {
    id: "10",
    type: "지출",
    category: "의료",
    amount: 28_000,
    memo: "병원 진료비",
  },
  {
    id: "11",
    type: "지출",
    category: "식비",
    amount: 32_000,
    memo: "저녁 회식",
  },
  {
    id: "12",
    type: "지출",
    category: "교육",
    amount: 89_000,
    memo: "온라인 강의",
  },
  {
    id: "13",
    type: "수입",
    category: "환급",
    amount: 47_500,
    memo: "연말정산 환급",
  },
  { id: "14", type: "지출", category: "주거", amount: 550_000, memo: "월세" },
  {
    id: "15",
    type: "지출",
    category: "생활",
    amount: 21_200,
    memo: "생활용품",
  },
  { id: "16", type: "지출", category: "교통", amount: 45_000, memo: "주유" },
  {
    id: "17",
    type: "수입",
    category: "부수입",
    amount: 80_000,
    memo: "프리랜스 의뢰",
  },
  {
    id: "18",
    type: "지출",
    category: "문화",
    amount: 16_000,
    memo: "영화 관람",
  },
  {
    id: "19",
    type: "지출",
    category: "식비",
    amount: 9_800,
    memo: "아침 식사",
  },
  {
    id: "20",
    type: "지출",
    category: "기타",
    amount: 7_500,
    memo: "소액 결제",
  },
];

export type DayTransactionsDialogProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * 일 거래내역 모달
 */
export const DayTransactionsDialog = ({
  open,
  onClose,
}: DayTransactionsDialogProps) => {
  const handleCreateDayTransaction = () => {
    overlay.open(({ isOpen, close }) => (
      <CreateDayTransactionDialog
        open={isOpen}
        onClose={close}
        transactionDate="2026-11-26"
      />
    ));
  };

  const handleEditDayTransaction = (transactionId: string) => {
    const transaction = MOCK_TRANSACTIONS.find(
      (transaction) => transaction.id === transactionId,
    );
    if (!transaction) {
      return;
    }

    overlay.open(({ isOpen, close }) => (
      <EditDayTransactionDialog
        open={isOpen}
        onClose={close}
        transactionId={transactionId}
        transactionDate="2026-11-26"
        defaultValues={{
          type: transaction.type === "수입" ? "INCOME" : "EXPENSES",
          category: transaction.category,
          amount: transaction.amount,
          memo: transaction.memo,
        }}
      />
    ));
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
        <div className="flex h-fit w-[800px] flex-col px-6 pt-4 pb-10">
          <div className="border-ods__border sticky top-0 mb-6 flex items-center justify-between border-b bg-white py-4">
            <Typography variant="h6" className="font-semibold text-gray-600">
              {"2026년 11월 26일"}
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
                      <TableCell className="flex-1 text-right">
                        100,000
                      </TableCell>
                      <TableCell className="flex-1 text-right">
                        100,000
                      </TableCell>
                      <TableCell className="flex-1 text-right">
                        100,000
                      </TableCell>
                      <TableCell className="flex-1 text-right">
                        100,000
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
                    {MOCK_TRANSACTIONS.map((row) => (
                      <TableRow
                        key={row.id}
                        hasBorderBottom
                        className="cursor-pointer"
                        onClick={() => handleEditDayTransaction(row.id)}
                      >
                        <TableCell className="w-20 text-center">
                          {row.type}
                        </TableCell>
                        <TableCell className="w-40 text-center">
                          {row.category}
                        </TableCell>
                        <TableCell className="w-30 text-right tabular-nums">
                          {row.amount.toLocaleString("ko-KR", {
                            maximumFractionDigits: 0,
                          })}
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
