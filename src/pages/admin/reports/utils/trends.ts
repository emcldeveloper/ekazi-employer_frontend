import type { ChartConfig } from "@/components/ui/chart";
import type { TrendPoint, Trends } from "@/@types/reports";

export type SeriesKey = "jobs" | "applications" | "applicants";
export type Granularity = "month" | "quarter" | "year";

type Totals = Record<SeriesKey, number>;

export interface TrendMonth extends Totals {
  index: number;
  // True for the current month, whose totals are still growing.
  inProgress: boolean;
}

export interface TrendPeriod extends Totals {
  key: string;
  shortLabel: string;
  label: string;
  inProgress: boolean;
  // True when the period does not contain all of its months.
  partial: boolean;
}

// Same colors as TrendsChart, so a metric looks the same in both reports.
export const seriesConfig = {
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

export const SERIES: SeriesKey[] = ["jobs", "applications", "applicants"];

// Recharts sorts legends and tooltips by name; this keeps them in SERIES order.
export const seriesOrder = (item: { dataKey?: unknown }) =>
  SERIES.indexOf(String(item.dataKey).replace("Pending", "") as SeriesKey);

// Months are counted from year 0, so ranges and gaps are plain arithmetic.
const toIndex = (month: string) => {
  const [year, m] = month.split("-").map(Number);
  return year * 12 + (m - 1);
};

const yearOf = (index: number) => Math.floor(index / 12);

export const formatMonth = (index: number, month: "short" | "long" = "long") =>
  new Date(yearOf(index), index % 12, 1).toLocaleDateString("en-US", {
    month,
    year: month === "short" ? "2-digit" : "numeric",
  });

export const formatPercent = (value: number) =>
  `${value > 0 ? "+" : ""}${Math.round(value).toLocaleString()}%`;

export const percentChange = (current: number, previous: number) =>
  previous ? ((current - previous) / previous) * 100 : null;

export const sumOf = (rows: Totals[], key: SeriesKey) =>
  rows.reduce((total, row) => total + row[key], 0);

export const jobRatio = (applications: number, jobs: number) =>
  jobs ? applications / jobs : null;

// One row per month with missing months as 0. Rows without a month cannot be
// placed on a timeline, so they are only counted.
export const buildMonths = (trends?: Trends) => {
  const sources: Record<SeriesKey, TrendPoint[]> = {
    jobs: trends?.jobs_posted ?? [],
    applications: trends?.applications ?? [],
    applicants: trends?.new_applicants ?? [],
  };
  const totals = new Map<number, Totals>();
  const undated: Totals = { jobs: 0, applications: 0, applicants: 0 };

  for (const key of SERIES) {
    for (const point of sources[key]) {
      const total = Number(point.total) || 0;
      if (!point.month) {
        undated[key] += total;
        continue;
      }
      const index = toIndex(point.month);
      const row = totals.get(index) ?? {
        jobs: 0,
        applications: 0,
        applicants: 0,
      };
      row[key] += total;
      totals.set(index, row);
    }
  }

  const months: TrendMonth[] = [];
  if (totals.size) {
    const now = new Date();
    const current = now.getFullYear() * 12 + now.getMonth();
    const last = Math.max(...totals.keys());
    for (let index = Math.min(...totals.keys()); index <= last; index++) {
      months.push({
        index,
        inProgress: index === current,
        ...(totals.get(index) ?? { jobs: 0, applications: 0, applicants: 0 }),
      });
    }
  }

  return { months, undated };
};

export const getYears = (months: TrendMonth[]) =>
  [...new Set(months.map((month) => yearOf(month.index)))].reverse();

// Range is "12", "24", "ytd", "all" or "year-2024".
export const selectRange = (months: TrendMonth[], range: string) => {
  const last = months.at(-1);
  if (!last || range === "all") return months;
  if (range === "ytd" || range.startsWith("year-")) {
    const year =
      range === "ytd" ? yearOf(last.index) : Number(range.replace("year-", ""));
    return months.filter((month) => yearOf(month.index) === year);
  }
  return months.slice(-Number(range));
};

// Finished months of the range, paired with the same months one period
// earlier. Returns null when the history does not reach back far enough.
export const getComparison = (
  months: TrendMonth[],
  visible: TrendMonth[],
  range: string,
) => {
  const current = visible.filter((month) => !month.inProgress);
  if (range === "all" || !current.length) return null;

  const shift = range === "24" ? 24 : 12;
  const from = current[0].index - shift;
  const to = current[current.length - 1].index - shift;
  if (from < months[0].index) return null;

  return {
    current,
    previous: months.filter(({ index }) => index >= from && index <= to),
  };
};

export const groupMonths = (
  months: TrendMonth[],
  granularity: Granularity,
): TrendPeriod[] => {
  const size = { month: 1, quarter: 3, year: 12 }[granularity];
  const groups = new Map<number, TrendMonth[]>();
  for (const month of months) {
    const group = Math.floor(month.index / size);
    groups.set(group, [...(groups.get(group) ?? []), month]);
  }

  return [...groups].map(([group, rows]) => {
    const start = group * size;
    const year = yearOf(start);
    const quarter = Math.floor((start % 12) / 3) + 1;
    const inProgress = rows.some((row) => row.inProgress);
    const [shortLabel, label] = {
      month: [formatMonth(start, "short"), formatMonth(start)],
      quarter: [
        `Q${quarter} ${String(year).slice(-2)}`,
        `Q${quarter} ${year}`,
      ],
      year: [String(year), String(year)],
    }[granularity];

    return {
      key: `${granularity}-${group}`,
      shortLabel,
      label,
      inProgress,
      partial: inProgress || rows.length < size,
      jobs: sumOf(rows, "jobs"),
      applications: sumOf(rows, "applications"),
      applicants: sumOf(rows, "applicants"),
    };
  });
};

export const periodLabel = (period: TrendPeriod) => {
  if (period.inProgress) return `${period.label} (in progress)`;
  return period.partial ? `${period.label} (partial)` : period.label;
};

const SPIKE_FACTOR = 3;
// Small months jump around a lot, so they are never called spikes.
const SPIKE_MINIMUM = 100;

// Single months above 3x both neighbors. A surge lasting several months is
// growth, not a spike.
const findSpikes = (
  months: TrendMonth[],
  visible: TrendMonth[],
  key: SeriesKey,
) => {
  const finished = months.filter((month) => !month.inProgress);
  const visibleIndexes = new Set(visible.map((month) => month.index));

  return finished.filter((month, i) => {
    const before = finished[i - 1];
    const after = finished[i + 1];
    return (
      before !== undefined &&
      after !== undefined &&
      visibleIndexes.has(month.index) &&
      month[key] >= SPIKE_MINIMUM &&
      month[key] > SPIKE_FACTOR * Math.max(before[key], after[key])
    );
  });
};

interface MonthChange {
  month: TrendMonth;
  change: number;
}

export const getHighlights = (
  months: TrendMonth[],
  visible: TrendMonth[],
  key: SeriesKey,
) => {
  const finished = visible.filter((month) => !month.inProgress);
  if (!finished.length) return null;

  const highest = (rows: TrendMonth[]) =>
    rows.reduce((best, row) => (row[key] > best[key] ? row : best));

  let rise: MonthChange | null = null;
  let drop: MonthChange | null = null;
  for (let i = 1; i < finished.length; i++) {
    const month = finished[i];
    const change = month[key] - finished[i - 1][key];
    if (change > 0 && (!rise || change > rise.change)) rise = { month, change };
    if (change < 0 && (!drop || change < drop.change)) drop = { month, change };
  }

  // Last six finished months of the range against the six before them.
  const end = finished[finished.length - 1].index;
  const history = months.filter((month) => month.index <= end).slice(-12);
  const sixMonthChange =
    history.length === 12
      ? percentChange(
          sumOf(history.slice(6), key),
          sumOf(history.slice(0, 6), key),
        )
      : null;

  const spikes = findSpikes(months, visible, key);

  return {
    peak: highest(finished),
    rise,
    drop,
    sustainedDrop:
      sixMonthChange !== null && sixMonthChange < -50 ? sixMonthChange : null,
    spikeCount: spikes.length,
    topSpike: spikes.length ? highest(spikes) : null,
  };
};
