import { ArrowDown, ArrowUp, Minus } from "lucide-react";
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatPercent,
  getComparison,
  jobRatio,
  percentChange,
  SERIES,
  seriesConfig,
  sumOf,
  type TrendMonth,
} from "../utils/trends";

interface TrendKpiCardsProps {
  months: TrendMonth[];
  visible: TrendMonth[];
  range: string;
}

const ratioOf = (rows: TrendMonth[]) =>
  jobRatio(sumOf(rows, "applications"), sumOf(rows, "jobs"));

function ChangeBadge({ change }: { change: number | null }) {
  if (change === null) return null;
  const Icon = change > 0 ? ArrowUp : change < 0 ? ArrowDown : Minus;

  return (
    <Badge variant={change < 0 ? "destructive" : "secondary"}>
      <Icon aria-hidden />
      {formatPercent(change)}
    </Badge>
  );
}

export function TrendKpiCards({ months, visible, range }: TrendKpiCardsProps) {
  const comparison = getComparison(months, visible, range);
  // The month in progress would make every sparkline end in a dip.
  const finished = visible.filter((month) => !month.inProgress);
  const ratio = ratioOf(visible);
  const currentRatio = comparison && ratioOf(comparison.current);
  const previousRatio = comparison && ratioOf(comparison.previous);

  const cards = [
    ...SERIES.map((key) => ({
      label: seriesConfig[key].label,
      value: sumOf(visible, key).toLocaleString(),
      change:
        comparison &&
        percentChange(
          sumOf(comparison.current, key),
          sumOf(comparison.previous, key),
        ),
      points: finished.map((month) => ({ value: month[key] as number | null })),
    })),
    {
      label: "Applications per job",
      value:
        ratio?.toLocaleString("en-US", { maximumFractionDigits: 1 }) ?? "—",
      change:
        currentRatio !== null && previousRatio !== null
          ? percentChange(currentRatio, previousRatio)
          : null,
      points: finished.map((month) => ({
        value: jobRatio(month.applications, month.jobs),
      })),
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label} size="sm">
          <CardHeader>
            <CardDescription>{card.label}</CardDescription>
            <CardTitle>
              <span className="text-2xl">{card.value}</span>
            </CardTitle>
            <CardAction>
              <ChangeBadge change={card.change} />
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="h-10 text-muted-foreground" aria-hidden>
              <ResponsiveContainer
                width="100%"
                height="100%"
                initialDimension={{ width: 200, height: 40 }}
              >
                <LineChart
                  data={card.points}
                  margin={{ top: 2, right: 2, bottom: 2, left: 2 }}
                  accessibilityLayer={false}
                >
                  <YAxis hide domain={[0, "dataMax"]} />
                  <Line
                    dataKey="value"
                    type="monotone"
                    stroke="currentColor"
                    strokeWidth={2}
                    dot={false}
                    activeDot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
