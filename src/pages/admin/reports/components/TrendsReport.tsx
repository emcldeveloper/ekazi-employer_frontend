import { useMemo, useState } from "react";

import type { Trends } from "@/@types/reports";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  buildMonths,
  getComparison,
  getYears,
  groupMonths,
  selectRange,
  type Granularity,
} from "../utils/trends";
import { TrendBreakdownTable } from "./TrendBreakdownTable";
import { TrendHighlights } from "./TrendHighlights";
import { TrendKpiCards } from "./TrendKpiCards";
import { TrendMetricChart } from "./TrendMetricChart";
import { TrendYearlyChart } from "./TrendYearlyChart";

interface TrendsReportProps {
  trends?: Trends;
  isLoading?: boolean;
  isError?: boolean;
}

export function TrendsReport({
  trends,
  isLoading,
  isError,
}: TrendsReportProps) {
  const [range, setRange] = useState("12");
  const [granularity, setGranularity] = useState<Granularity>("month");

  const { months, undated } = useMemo(() => buildMonths(trends), [trends]);
  const visible = useMemo(() => selectRange(months, range), [months, range]);
  const periods = useMemo(
    () => groupMonths(visible, granularity),
    [visible, granularity],
  );

  if (isLoading || !months.length) {
    const message = isError
      ? "Trends could not be loaded."
      : "No trend data available.";

    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        {isLoading ? <Spinner /> : message}
      </div>
    );
  }

  const notes: string[] = [];
  if (getComparison(months, visible, range)) {
    notes.push(
      `Card percentages compare finished months with the same months ${range === "24" ? "two years" : "a year"} earlier.`,
    );
  }
  if (undated.applications > 0) {
    notes.push(
      `${undated.applications.toLocaleString()} applications without a date are not included.`,
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-lg font-semibold">Key Trends</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Select value={range} onValueChange={setRange}>
            <SelectTrigger aria-label="Date range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="12">Last 12 months</SelectItem>
                <SelectItem value="24">Last 24 months</SelectItem>
                <SelectItem value="ytd">Year to date</SelectItem>
                <SelectItem value="all">All time</SelectItem>
              </SelectGroup>
              <SelectGroup>
                <SelectLabel>Single year</SelectLabel>
                {getYears(months).map((year) => (
                  <SelectItem key={year} value={`year-${year}`}>
                    {year}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>

          <Tabs
            value={granularity}
            onValueChange={(value) => setGranularity(value as Granularity)}
          >
            <TabsList aria-label="Group by">
              <TabsTrigger value="month">Monthly</TabsTrigger>
              <TabsTrigger value="quarter">Quarterly</TabsTrigger>
              <TabsTrigger value="year">Yearly</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>

      <TrendKpiCards months={months} visible={visible} range={range} />

      {notes.length > 0 && (
        <p className="text-xs text-muted-foreground">{notes.join(" ")}</p>
      )}

      <div className="grid gap-4 xl:grid-cols-2">
        <TrendMetricChart periods={periods} allowLogScale={range === "all"} />
        <TrendYearlyChart months={months} />
      </div>

      <TrendHighlights months={months} visible={visible} />

      {/* The key resets paging when the rows change. */}
      <TrendBreakdownTable key={`${range}-${granularity}`} periods={periods} />
    </div>
  );
}
