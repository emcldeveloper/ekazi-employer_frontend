import { useMemo, useState } from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import type { TrendPoint, Trends } from "@/@types/reports";

interface TrendsChartProps {
  trends?: Trends;
  isLoading?: boolean;
}

type SeriesKey = "jobs" | "applications" | "applicants";

type TrendRow = { month: string } & Record<SeriesKey, number | null>;

// The theme's chart tokens are all blue, so the three series get distinct
// hues: blue, orange and teal. Dark mode uses lighter tints of each.
const chartConfig = {
  jobs: {
    label: "Jobs posted",
    theme: { light: "var(--chart-2)", dark: "var(--chart-1)" },
  },
  applications: {
    label: "Applications",
    theme: { light: "oklch(0.64 0.2 42)", dark: "oklch(0.75 0.17 55)" },
  },
  applicants: {
    label: "New applicants",
    theme: { light: "oklch(0.58 0.11 175)", dark: "oklch(0.76 0.12 175)" },
  },
} satisfies ChartConfig;

const SERIES = Object.keys(chartConfig) as SeriesKey[];

const RANGES = [
  { value: "12", label: "Last 12 months" },
  { value: "24", label: "Last 24 months" },
  { value: "60", label: "Last 5 years" },
  { value: "all", label: "All time" },
];

// "2026-12" -> months since year 0, so month gaps can be filled by counting.
const toIndex = (month: string) => {
  const [year, m] = month.split("-").map(Number);
  return year * 12 + (m - 1);
};

const fromIndex = (index: number) => {
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  return `${year}-${String(month).padStart(2, "0")}`;
};

const monthDate = (month: string) => {
  const [year, m] = month.split("-").map(Number);
  return new Date(year, m - 1, 1);
};

const formatTick = (month: string) =>
  monthDate(month).toLocaleDateString("en-US", {
    month: "short",
    year: "2-digit",
  });

const formatLongMonth = (month: string) =>
  monthDate(month).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

const currentMonth = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

// Merges the three series into one row per month, fills months that are
// missing from a series with 0, and counts rows that have no month.
const buildRows = (trends?: Trends) => {
  const sources: Record<SeriesKey, TrendPoint[]> = {
    jobs: trends?.jobs_posted ?? [],
    applications: trends?.applications ?? [],
    applicants: trends?.new_applicants ?? [],
  };

  const totals = new Map<string, Record<SeriesKey, number>>();
  const undated: Record<SeriesKey, number> = {
    jobs: 0,
    applications: 0,
    applicants: 0,
  };

  for (const key of SERIES) {
    for (const point of sources[key]) {
      const total = Number(point.total) || 0;

      if (!point.month) {
        undated[key] += total;
        continue;
      }

      const row = totals.get(point.month) ?? {
        jobs: 0,
        applications: 0,
        applicants: 0,
      };
      row[key] += total;
      totals.set(point.month, row);
    }
  }

  const indexes = [...totals.keys()].map(toIndex);
  if (!indexes.length) return { rows: [] as TrendRow[], undated };

  const first = Math.min(...indexes);
  const last = Math.max(...indexes);
  const rows: TrendRow[] = [];

  for (let i = first; i <= last; i++) {
    const month = fromIndex(i);
    const row = totals.get(month);
    rows.push({
      month,
      jobs: row?.jobs ?? 0,
      applications: row?.applications ?? 0,
      applicants: row?.applicants ?? 0,
    });
  }

  return { rows, undated };
};

export function TrendsChart({ trends, isLoading }: TrendsChartProps) {
  const [range, setRange] = useState("12");
  const [logScale, setLogScale] = useState(false);

  const { rows, undated } = useMemo(() => buildRows(trends), [trends]);

  const chartData = useMemo(() => {
    const visible = range === "all" ? rows : rows.slice(-Number(range));
    if (!logScale) return visible;

    // A log axis cannot show 0, so zero months become gaps in the line.
    return visible.map((row) => {
      const next = { ...row };
      for (const key of SERIES) {
        if (next[key] === 0) next[key] = null;
      }
      return next;
    });
  }, [rows, range, logScale]);

  const lastMonth = rows.at(-1)?.month;
  const isPartial = lastMonth === currentMonth();
  const undatedApplications = undated.applications;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Key Trends</CardTitle>
        <CardDescription>
          Jobs posted, applications and new applicants per month
        </CardDescription>
        <CardAction>
          <div className="flex flex-wrap items-center justify-end gap-4">
            <div className="flex items-center gap-2">
              <Switch
                id="trends-log-scale"
                size="sm"
                checked={logScale}
                onCheckedChange={setLogScale}
              />
              <Label htmlFor="trends-log-scale">Log scale</Label>
            </div>

            <Select value={range} onValueChange={setRange}>
              <SelectTrigger size="sm" aria-label="Date range">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {RANGES.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardAction>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <Spinner />
          </div>
        ) : !chartData.length ? (
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            No trend data available.
          </div>
        ) : (
          <ChartContainer config={chartConfig}>
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{ left: 12, right: 12, top: 8 }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={24}
                tickFormatter={formatTick}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                width={48}
                scale={logScale ? "log" : "auto"}
                domain={logScale ? [1, "auto"] : [0, "auto"]}
                allowDataOverflow={logScale}
                tickFormatter={(value: number) => value.toLocaleString()}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    labelFormatter={(_, payload) => {
                      const month = payload?.[0]?.payload?.month as
                        | string
                        | undefined;
                      if (!month) return null;
                      return month === lastMonth && isPartial
                        ? `${formatLongMonth(month)} (in progress)`
                        : formatLongMonth(month);
                    }}
                  />
                }
              />
              <ChartLegend content={<ChartLegendContent />} />

              {SERIES.map((key) => (
                <Line
                  key={key}
                  dataKey={key}
                  type="monotone"
                  stroke={`var(--color-${key})`}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              ))}
            </LineChart>
          </ChartContainer>
        )}
      </CardContent>

      {!isLoading && (isPartial || undatedApplications > 0) && (
        <CardFooter>
          <p className="text-xs text-muted-foreground">
            {isPartial && lastMonth
              ? `${formatLongMonth(lastMonth)} is still in progress. `
              : ""}
            {undatedApplications > 0
              ? `${undatedApplications.toLocaleString()} applications without a date are not shown.`
              : ""}
          </p>
        </CardFooter>
      )}
    </Card>
  );
}
