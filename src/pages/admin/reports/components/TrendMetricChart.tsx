import { useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardAction,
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
  type ChartConfig,
} from "@/components/ui/chart";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  periodLabel,
  SERIES,
  seriesConfig,
  seriesOrder,
  type SeriesKey,
  type TrendPeriod,
} from "../utils/trends";

interface TrendMetricChartProps {
  periods: TrendPeriod[];
  allowLogScale: boolean;
}

type View = SeriesKey | "compare";

// Each series is drawn twice: solid for finished periods, and a dashed
// "Pending" segment leading into the period still in progress.
const chartConfig = {
  ...seriesConfig,
  jobsPending: seriesConfig.jobs,
  applicationsPending: seriesConfig.applications,
  applicantsPending: seriesConfig.applicants,
} satisfies ChartConfig;

const VIEWS: { value: View; label: string }[] = [
  { value: "jobs", label: "Jobs" },
  { value: "applications", label: "Applications" },
  { value: "applicants", label: "Applicants" },
  { value: "compare", label: "Compare" },
];

const nextPowerOfTen = (max: number) =>
  10 ** Math.ceil(Math.log10(Math.max(max, 10)));

const buildChartData = (
  periods: TrendPeriod[],
  compare: boolean,
  logScale: boolean,
) =>
  periods.map((period, i) => {
    const row: Record<string, string | number | null> = {
      shortLabel: period.shortLabel,
      label: periodLabel(period),
    };

    for (const key of SERIES) {
      const base = periods.find((item) => item[key] > 0)?.[key];
      const scaled =
        compare && base ? Math.round((period[key] / base) * 100) : period[key];
      // A log axis cannot show 0, so those periods become gaps.
      const value = logScale && scaled === 0 ? null : scaled;
      const onPendingLine =
        period.inProgress || periods[i + 1]?.inProgress === true;

      row[key] = period.inProgress ? null : value;
      row[`${key}Pending`] = onPendingLine ? value : null;
    }

    return row;
  });

export function TrendMetricChart({
  periods,
  allowLogScale,
}: TrendMetricChartProps) {
  const [view, setView] = useState<View>("jobs");
  const [logEnabled, setLogEnabled] = useState(false);

  const compare = view === "compare";
  const logScale = allowLogScale && logEnabled;
  const shown = compare ? SERIES : [view];
  const chartData = buildChartData(periods, compare, logScale);
  const dot = periods.length <= 12 ? { r: 3, fillOpacity: 1 } : false;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trend</CardTitle>
        <CardDescription>
          {compare
            ? "Each metric indexed to 100 at its first period in the range"
            : `${seriesConfig[view].label} over time`}
        </CardDescription>
        {allowLogScale && (
          <CardAction>
            <div className="flex items-center gap-2">
              <Switch
                id="trend-metric-log-scale"
                size="sm"
                checked={logEnabled}
                onCheckedChange={setLogEnabled}
              />
              <Label htmlFor="trend-metric-log-scale">Log scale</Label>
            </div>
          </CardAction>
        )}
      </CardHeader>
      <CardContent>
        <Tabs value={view} onValueChange={(value) => setView(value as View)}>
          <div className="overflow-x-auto overflow-y-hidden">
            <TabsList>
              {VIEWS.map((item) => (
                <TabsTrigger key={item.value} value={item.value}>
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <TabsContent value={view}>
            <ChartContainer config={chartConfig}>
              <AreaChart
                accessibilityLayer
                data={chartData}
                margin={{ left: 0, right: 12, top: 8 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="shortLabel"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  minTickGap={24}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  width={56}
                  scale={logScale ? "log" : "auto"}
                  domain={logScale ? [1, nextPowerOfTen] : [0, "auto"]}
                  tickFormatter={(value: number) => value.toLocaleString()}
                />
                <ChartTooltip
                  itemSorter={seriesOrder}
                  content={({ active, payload, label }) => (
                    <ChartTooltipContent
                      active={active}
                      label={label}
                      // The last finished period is on both the solid and the
                      // dashed line, so list it once.
                      payload={payload?.filter((item) => {
                        const key = String(item.dataKey);
                        return (
                          !key.endsWith("Pending") ||
                          item.payload[key.replace("Pending", "")] === null
                        );
                      })}
                      labelFormatter={(_, items) => items[0]?.payload?.label}
                    />
                  )}
                />
                {compare && (
                  <ChartLegend
                    itemSorter={seriesOrder}
                    content={<ChartLegendContent />}
                  />
                )}

                {shown.map((key) => (
                  <Area
                    key={key}
                    dataKey={key}
                    type="monotone"
                    stroke={`var(--color-${key})`}
                    strokeWidth={2}
                    fill={`var(--color-${key})`}
                    fillOpacity={compare ? 0 : 0.12}
                    dot={dot}
                  />
                ))}
                {shown.map((key) => (
                  <Area
                    key={`${key}Pending`}
                    dataKey={`${key}Pending`}
                    type="monotone"
                    stroke={`var(--color-${key})`}
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    fill={`var(--color-${key})`}
                    fillOpacity={compare ? 0 : 0.05}
                    dot={dot && { ...dot, strokeDasharray: "0" }}
                    legendType="none"
                  />
                ))}
              </AreaChart>
            </ChartContainer>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
