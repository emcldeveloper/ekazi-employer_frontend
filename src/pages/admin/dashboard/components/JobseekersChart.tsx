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
  type ChartConfig,
} from "@/components/ui/chart";
import type { JobseekerProfile } from "@/@types/admin-dashboard";

interface JobseekersChartProps {
  jobseekerProfiles: JobseekerProfile[];
}

// One hue per theme, blended into the card: the more complete the profile,
// the stronger the color.
const rangeColor = (strength: number) => ({
  light: `color-mix(in oklab, var(--chart-5) ${strength}%, var(--card))`,
  dark: `color-mix(in oklab, var(--chart-1) ${strength}%, var(--card))`,
});

// Recharts sorts legend and tooltip items by key, so keys are numbered in order.
const chartConfig = {
  range1: { label: "0-20%", theme: rangeColor(25) },
  range2: { label: "21-40%", theme: rangeColor(40) },
  range3: { label: "41-60%", theme: rangeColor(55) },
  range4: { label: "61-80%", theme: rangeColor(70) },
  range5: { label: "81-99%", theme: rangeColor(85) },
  range6: { label: "100%", theme: rangeColor(100) },
} satisfies ChartConfig;

export function JobseekersChart({
  jobseekerProfiles = [],
}: JobseekersChartProps) {
  const chartData = jobseekerProfiles.map((item) => ({
    month: item.period,
    range1: Number(item.ranges?.["0-20"] ?? 0),
    range2: Number(item.ranges?.["21-40"] ?? 0),
    range3: Number(item.ranges?.["41-60"] ?? 0),
    range4: Number(item.ranges?.["61-80"] ?? 0),
    range5: Number(item.ranges?.["81-99"] ?? 0),
    range6: Number(item.complete),
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Job Seekers Overview</CardTitle>
        <CardDescription>
          Monthly registrations by profile completion
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => value.slice(0, 3)}
            />

            <YAxis tickLine={false} axisLine={false} tickMargin={8} />

            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />

            {Object.keys(chartConfig).map((key) => (
              <Bar
                key={key}
                dataKey={key}
                stackId="profiles"
                fill={`var(--color-${key})`}
              />
            ))}
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
