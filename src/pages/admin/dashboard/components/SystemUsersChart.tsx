import { Pie, PieChart } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { UserDistribution } from "@/@types/admin-dashboard";

interface SystemUsersChartProps {
  userDistribution?: UserDistribution[];
}

const chartConfig = {} satisfies ChartConfig;

// Keyed by the names the API returns. The two largest groups sit next to each
// other, so they get clearly different shades.
const userColors: Record<string, string> = {
  "Job Seekers": "var(--chart-1)",
  Employers: "var(--chart-4)",
  Recruiters: "var(--chart-2)",
  Freelancers: "var(--chart-3)",
  Administrators: "var(--chart-5)",
};

export function SystemUsersChart({
  userDistribution = [],
}: SystemUsersChartProps) {
  const chartData = userDistribution
    .map((item) => ({
      name: item.name,
      users: Number(item.value),
      fill: userColors[item.name] ?? "var(--muted-foreground)",
    }))
    .sort((a, b) => b.users - a.users);

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>System Users</CardTitle>
        <CardDescription>Overview of registered system users</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-62.5 pb-0"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="users"
              nameKey="name"
              stroke="var(--card)"
            />
          </PieChart>
        </ChartContainer>

        {/* Counts live here because labels on the tiny slices would overlap */}
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 pt-3 text-xs">
          {chartData.map((item) => (
            <li key={item.name} className="flex items-center gap-1.5">
              <span
                className="size-2 shrink-0 rounded-[2px]"
                style={{ backgroundColor: item.fill }}
              />
              <span className="text-muted-foreground">{item.name}</span>
              <span className="font-medium tabular-nums">
                {item.users.toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
