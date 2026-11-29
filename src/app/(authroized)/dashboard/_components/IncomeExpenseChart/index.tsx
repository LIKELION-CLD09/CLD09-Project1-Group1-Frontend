"use client";

import { useMemo, useState } from "react";

import { cn } from "@/ui/utils/tailwind/cn";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type XAxisTickContentProps,
} from "recharts";

type PeriodType = "week" | "month";

type IncomeExpenseSource = {
  year: number;
  month: number;
  weekInMonth?: number;
  income: number;
  expense: number;
};

type IncomeExpenseDatum = IncomeExpenseSource & {
  /** 툴팁 등 한 줄 표시용 */
  label: string;
  /** X축 틱 (주별일 때 줄바꿈 포함 가능) */
  xAxisLabel: string;
};

const MOCK_WEEKLY_SOURCE: IncomeExpenseSource[] = [
  { year: 2026, month: 3, weekInMonth: 1, income: 420_000, expense: 280_000 },
  { year: 2026, month: 3, weekInMonth: 2, income: 510_000, expense: 320_000 },
  { year: 2026, month: 4, weekInMonth: 1, income: 380_000, expense: 410_000 },
  { year: 2026, month: 4, weekInMonth: 2, income: 620_000, expense: 290_000 },
  { year: 2026, month: 5, weekInMonth: 1, income: 480_000, expense: 360_000 },
  { year: 2026, month: 5, weekInMonth: 2, income: 550_000, expense: 310_000 },
];

const MOCK_MONTHLY_SOURCE: IncomeExpenseSource[] = [
  { year: 2026, month: 3, income: 1_820_000, expense: 1_240_000 },
  { year: 2026, month: 4, income: 2_050_000, expense: 1_380_000 },
  { year: 2026, month: 5, income: 1_760_000, expense: 1_520_000 },
  { year: 2026, month: 6, income: 2_340_000, expense: 1_290_000 },
  { year: 2026, month: 7, income: 2_100_000, expense: 1_470_000 },
  { year: 2026, month: 8, income: 2_480_000, expense: 1_350_000 },
];

const CHART_COLORS = {
  income: "#718B69",
  expense: "#d97706",
  grid: "#e8eaed",
  axis: "#9aa0a6",
  tooltipBorder: "#e8eaed",
  tooltipBg: "#ffffff",
  tooltipText: "#3c4043",
  tooltipMuted: "#9aa0a6",
} as const;

/**
 * 수입/지출 차트
 */
export const IncomeExpenseChart = () => {
  const [periodType, setPeriodType] = useState<PeriodType>("month");

  const chartData = useMemo(() => {
    const source =
      periodType === "week" ? MOCK_WEEKLY_SOURCE : MOCK_MONTHLY_SOURCE;

    return Helper.toChartData(periodType, source);
  }, [periodType]);

  const handlePeriodChange = (
    _event: React.MouseEvent<HTMLElement>,
    next: PeriodType | null,
  ) => {
    if (next) {
      setPeriodType(next);
    }
  };

  return (
    <div className={cn("flex h-full w-full flex-col gap-3")}>
      <div className={cn("flex w-full items-center justify-end pr-6")}>
        <ToggleButtonGroup
          exclusive
          onChange={handlePeriodChange}
          size="small"
          value={periodType}
        >
          <ToggleButton value="week">주별</ToggleButton>
          <ToggleButton value="month">월별</ToggleButton>
        </ToggleButtonGroup>
      </div>

      <div className={cn("relative min-h-0 w-full flex-1")}>
        <ResponsiveContainer height="100%" width="100%">
          <AreaChart
            data={chartData}
            margin={{
              top: 8,
              right: 24,
              left: 4,
              bottom: periodType === "week" ? 20 : 4,
            }}
          >
            <defs>
              <linearGradient id="incomeGradient" x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={CHART_COLORS.income}
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor={CHART_COLORS.income}
                  stopOpacity={0.02}
                />
              </linearGradient>
              <linearGradient id="expenseGradient" x1="0" x2="0" y1="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={CHART_COLORS.expense}
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor={CHART_COLORS.expense}
                  stopOpacity={0.02}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke={CHART_COLORS.grid}
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              axisLine={false}
              dataKey="xAxisLabel"
              dy={8}
              interval={0}
              padding={{ left: 12, right: 12 }}
              tick={IncomeExpenseXAxisTick}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              axisLine={false}
              domain={[0, "auto"]}
              tick={{
                fill: CHART_COLORS.axis,
                fontSize: 12,
                textAnchor: "end",
              }}
              tickFormatter={Helper.formatYAxisTick}
              tickLine={false}
              tickMargin={4}
              width={52}
            />

            <Legend
              formatter={(value) => (value === "income" ? "수입" : "지출")}
              iconType="plainline"
              wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
            />

            <Tooltip content={<IncomeExpenseTooltip />} cursor={false} />

            <Area
              activeDot={Helper.createActiveDot(CHART_COLORS.income)}
              dataKey="income"
              fill="url(#incomeGradient)"
              name="income"
              stroke={CHART_COLORS.income}
              strokeWidth={2}
              type="monotone"
            />

            <Area
              activeDot={Helper.createActiveDot(CHART_COLORS.expense)}
              dataKey="expense"
              fill="url(#expenseGradient)"
              name="expense"
              stroke={CHART_COLORS.expense}
              strokeWidth={2}
              type="monotone"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/**
 * 수입/지출 차트 툴팁
 */
const IncomeExpenseTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{
    dataKey?: string;
    value?: number;
    color?: string;
    payload?: IncomeExpenseDatum;
  }>;
  label?: string;
}) => {
  if (!active || !payload?.length) {
    return null;
  }

  const incomeEntry = payload.find((entry) => entry.dataKey === "income");
  const expenseEntry = payload.find((entry) => entry.dataKey === "expense");
  const income = incomeEntry?.value ?? 0;
  const expense = expenseEntry?.value ?? 0;
  const datum = incomeEntry?.payload as IncomeExpenseDatum | undefined;
  const tooltipTitle = datum?.label ?? label ?? "";

  return (
    <div
      className={cn(
        "flex flex-col gap-1 px-3 py-2",
        "rounded-lg border shadow-sm",
      )}
      style={{
        backgroundColor: CHART_COLORS.tooltipBg,
        borderColor: CHART_COLORS.tooltipBorder,
      }}
    >
      <span
        className={cn("ods__typo__caption font-medium")}
        style={{ color: CHART_COLORS.tooltipMuted }}
      >
        {tooltipTitle}
      </span>
      <span
        className={cn("ods__typo__label-small font-semibold")}
        style={{ color: CHART_COLORS.income }}
      >
        수입 {Helper.formatWon(income)}
      </span>
      <span
        className={cn("ods__typo__label-small font-semibold")}
        style={{ color: CHART_COLORS.expense }}
      >
        지출 {Helper.formatWon(expense)}
      </span>
    </div>
  );
};

const resolveXAxisTickTextAnchor = (
  index: number,
  visibleTicksCount: number,
): "start" | "middle" | "end" => {
  if (index === 0) {
    return "start";
  }

  if (index === visibleTicksCount - 1) {
    return "end";
  }

  return "middle";
};

const toSvgCoordinate = (value: number | string) => {
  if (typeof value === "number") {
    return value;
  }

  const parsed = Number.parseFloat(value);
  return Number.isNaN(parsed) ? 0 : parsed;
};

const IncomeExpenseXAxisTick = ({
  index,
  payload,
  visibleTicksCount,
  x,
  y,
}: XAxisTickContentProps) => {
  const xPos = toSvgCoordinate(x);
  const yPos = toSvgCoordinate(y);
  const value = String(payload.value ?? "");
  const lines = value.includes("\n") ? value.split("\n") : [value];
  const textAnchor = resolveXAxisTickTextAnchor(index, visibleTicksCount);

  return (
    <text
      fill={CHART_COLORS.axis}
      fontSize={11}
      textAnchor={textAnchor}
      x={xPos}
      y={yPos}
    >
      {lines.map((line, lineIndex) => (
        <tspan
          key={`${line}-${lineIndex}`}
          dy={lineIndex === 0 ? 8 : 14}
          x={xPos}
        >
          {line}
        </tspan>
      ))}
    </text>
  );
};

class Helper {
  /**
   * 두 자리 숫자로 패딩
   */
  static padTwoDigits(value: number) {
    return String(value).padStart(2, "0");
  }

  /**
   * 차트 X축 라벨 포맷팅
   */
  static formatXAxisLabel(periodType: PeriodType, item: IncomeExpenseSource) {
    const yearMonth = `${item.year}-${this.padTwoDigits(item.month)}`;

    if (periodType === "month") {
      return yearMonth;
    }

    return `${yearMonth}\n${item.weekInMonth ?? 1}주차`;
  }

  /**
   * 툴팁·한 줄 라벨 포맷팅
   */
  static formatTooltipLabel(periodType: PeriodType, item: IncomeExpenseSource) {
    const yearMonth = `${item.year}-${this.padTwoDigits(item.month)}`;

    if (periodType === "month") {
      return yearMonth;
    }

    return `${yearMonth} ${item.weekInMonth ?? 1}주차`;
  }

  /**
   * 차트 데이터 변환
   */
  static toChartData(
    periodType: PeriodType,
    source: IncomeExpenseSource[],
  ): IncomeExpenseDatum[] {
    return source.map((item) => ({
      ...item,
      label: this.formatTooltipLabel(periodType, item),
      xAxisLabel: this.formatXAxisLabel(periodType, item),
    }));
  }

  /**
   * 원 단위 포맷팅
   */
  static formatWon(value: number) {
    return `${value.toLocaleString("ko-KR")}원`;
  }

  /**
   * Y축 틱 포맷팅
   */
  static formatYAxisTick(value: number) {
    if (value >= 10_000) {
      return `${Math.round(value / 10_000)}만`;
    }

    if (value >= 1_000) {
      return `${Math.round(value / 1_000)}천`;
    }

    return String(value);
  }

  /**
   * 활성 도트 생성
   */
  static createActiveDot(fill: string) {
    return {
      fill,
      r: 4,
      stroke: "#ffffff",
      strokeWidth: 2,
    };
  }
}
