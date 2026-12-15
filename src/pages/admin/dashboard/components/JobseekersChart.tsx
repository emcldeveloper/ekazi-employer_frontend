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

// Diverging scale: orange for incomplete profiles, blue for complete ones.
// Each side fades toward the card at the middle, so the strongest colors mark
// the least and the most complete profiles. Dark mode uses lighter hues so
// they stand out on a dark card.
const HUES = {
  orange: { light: "oklch(0.64 0.2 42)", dark: "oklch(0.75 0.17 55)" },
  blue: { light: "var(--chart-5)", dark: "var(--chart-1)" },
};

const rangeColor = (hue: keyof typeof HUES, strength: number) => ({
  light: `color-mix(in oklab, ${HUES[hue].light} ${strength}%, var(--card))`,
  dark: `color-mix(in oklab, ${HUES[hue].dark} ${strength}%, var(--card))`,
});

// Recharts sorts legend and tooltip items by key, so keys are numbered in order.
const chartConfig = {
  range1: { label: "0-20%", theme: rangeColor("orange", 100) },
  range2: { label: "21-40%", theme: rangeColor("orange", 70) },
  range3: { label: "41-60%", theme: rangeColor("orange", 40) },
  range4: { label: "61-80%", theme: rangeColor("blue", 40) },
  range5: { label: "81-99%", theme: rangeColor("blue", 70) },
  range6: { label: "100%", theme: rangeColor("blue", 100) },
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
