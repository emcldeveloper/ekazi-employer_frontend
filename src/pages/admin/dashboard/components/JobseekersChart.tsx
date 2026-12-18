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

// Sequential blue scale from the lightest to the darkest blue.
const BLUES = ["#57AAE4", "#128DE4", "#407EA9", "#0C5E98", "#083E65"];

// The least complete profiles get the faintest color against the card, and
// complete ones the strongest: light to dark in light mode, reversed in dark
// mode. The palette has five blues, so 0-20% fades the first color toward
// the card.
const LIGHT = BLUES;
const DARK = [...BLUES].reverse();

const fade = (color: string) =>
  `color-mix(in oklab, ${color} 60%, var(--card))`;

// Recharts sorts legend and tooltip items by key, so keys are numbered in order.
const chartConfig = {
  range1: {
    label: "0-20%",
    theme: { light: fade(LIGHT[0]), dark: fade(DARK[0]) },
  },
  range2: { label: "21-40%", theme: { light: LIGHT[0], dark: DARK[0] } },
  range3: { label: "41-60%", theme: { light: LIGHT[1], dark: DARK[1] } },
  range4: { label: "61-80%", theme: { light: LIGHT[2], dark: DARK[2] } },
  range5: { label: "81-99%", theme: { light: LIGHT[3], dark: DARK[3] } },
  range6: { label: "100%", theme: { light: LIGHT[4], dark: DARK[4] } },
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
