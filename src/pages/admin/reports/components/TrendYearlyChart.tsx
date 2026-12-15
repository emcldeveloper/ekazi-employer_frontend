import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  groupMonths,
  periodLabel,
  SERIES,
  seriesConfig,
  seriesOrder,
  type TrendMonth,
} from "../utils/trends";

interface TrendYearlyChartProps {
  months: TrendMonth[];
}

export function TrendYearlyChart({ months }: TrendYearlyChartProps) {
  // Memoized so that changing the filters does not replay the bar animation.
  const chartData = useMemo(
    () =>
      groupMonths(months, "year").map((year) => ({
        ...year,
        label: periodLabel(year),
      })),
    [months],
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Year over year</CardTitle>
        <CardDescription>
          Yearly totals for all time, not affected by the date range
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={seriesConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{ left: 0, right: 12, top: 8 }}
            barGap={2}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="shortLabel"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={56}
              tickFormatter={(value: number) => value.toLocaleString()}
            />
            <ChartTooltip
              itemSorter={seriesOrder}
              content={
                <ChartTooltipContent
                  labelFormatter={(_, items) => items[0]?.payload?.label}
                />
              }
            />
            <ChartLegend
              itemSorter={seriesOrder}
              content={<ChartLegendContent />}
            />
            {SERIES.map((key) => (
              <Bar
                key={key}
                dataKey={key}
                fill={`var(--color-${key})`}
                radius={[2, 2, 0, 0]}
              />
            ))}
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
