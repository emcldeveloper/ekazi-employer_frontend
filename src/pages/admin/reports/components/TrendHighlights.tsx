import { TriangleAlert } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  formatMonth,
  formatPercent,
  getHighlights,
  SERIES,
  seriesConfig,
  type TrendMonth,
} from "../utils/trends";

interface TrendHighlightsProps {
  months: TrendMonth[];
  visible: TrendMonth[];
}

export function TrendHighlights({ months, visible }: TrendHighlightsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Highlights</CardTitle>
        <CardDescription>Finished months in the selected range</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 lg:grid-cols-3">
          {SERIES.map((key) => {
            const highlights = getHighlights(months, visible, key);
            if (!highlights) return null;
            const { peak, rise, drop, sustainedDrop, spikeCount, topSpike } =
              highlights;

            const facts = [
              {
                label: "Peak month",
                value: `${peak[key].toLocaleString()} in ${formatMonth(peak.index)}`,
              },
              {
                label: "Largest rise",
                value: rise
                  ? `+${rise.change.toLocaleString()} in ${formatMonth(rise.month.index)}`
                  : "—",
              },
              {
                label: "Largest drop",
                value: drop
                  ? `${drop.change.toLocaleString()} in ${formatMonth(drop.month.index)}`
                  : "—",
              },
            ];

            const alerts: string[] = [];
            if (sustainedDrop !== null) {
              alerts.push(
                `Latest 6 finished months are ${formatPercent(sustainedDrop)} against the 6 before.`,
              );
            }
            if (topSpike) {
              alerts.push(
                `${spikeCount} one-month ${spikeCount === 1 ? "spike" : "spikes"}, highest ${topSpike[key].toLocaleString()} in ${formatMonth(topSpike.index)}. Possible bulk import.`,
              );
            }

            return (
              <section key={key} className="space-y-3">
                <h3 className="font-medium">{seriesConfig[key].label}</h3>
                <dl className="space-y-1">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-wrap justify-between gap-x-4"
                    >
                      <dt className="text-muted-foreground">{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
                {alerts.map((alert) => (
                  <p key={alert} className="flex gap-2">
                    <TriangleAlert
                      size={16}
                      className="mt-0.5 shrink-0"
                      aria-hidden
                    />
                    {alert}
                  </p>
                ))}
              </section>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
