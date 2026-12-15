import { useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Download } from "lucide-react";

import { DataPagination } from "@/components/data-pagination";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatPercent,
  jobRatio,
  percentChange,
  periodLabel,
  SERIES,
  seriesConfig,
  type SeriesKey,
  type TrendPeriod,
} from "../utils/trends";

interface TrendBreakdownTableProps {
  periods: TrendPeriod[];
}

type SortKey = "order" | SeriesKey | "ratio";

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "order", label: "Period" },
  ...SERIES.map((key) => ({ key, label: seriesConfig[key].label })),
  { key: "ratio", label: "Applications per job" },
];

// Changes are left out when either period is incomplete, because a short
// period would always look like a drop.
const buildRows = (periods: TrendPeriod[]) =>
  periods.map((period, order) => {
    const previous = periods[order - 1];
    const comparable = previous && !previous.partial && !period.partial;
    const change = (key: SeriesKey) =>
      comparable ? percentChange(period[key], previous[key]) : null;

    return {
      key: period.key,
      label: periodLabel(period),
      order,
      jobs: period.jobs,
      applications: period.applications,
      applicants: period.applicants,
      ratio: jobRatio(period.applications, period.jobs),
      changes: {
        jobs: change("jobs"),
        applications: change("applications"),
        applicants: change("applicants"),
      },
    };
  });

type Row = ReturnType<typeof buildRows>[number];

const exportCsv = (rows: Row[]) => {
  const header = [
    "Period",
    ...SERIES.flatMap((key) => [
      seriesConfig[key].label,
      `${seriesConfig[key].label} change (%)`,
    ]),
    "Applications per job",
  ];
  const lines = rows.map((row) => [
    row.label,
    ...SERIES.flatMap((key) => [row[key], row.changes[key]?.toFixed(1) ?? ""]),
    row.ratio?.toFixed(2) ?? "",
  ]);
  const csv = [header, ...lines].map((line) => line.join(",")).join("\r\n");

  const url = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "key-trends.csv";
  link.click();
  URL.revokeObjectURL(url);
};

export function TrendBreakdownTable({ periods }: TrendBreakdownTableProps) {
  const [sort, setSort] = useState<{ key: SortKey; descending: boolean }>({
    key: "order",
    descending: true,
  });
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(12);

  const rows = buildRows(periods).sort((a, b) => {
    const left = a[sort.key];
    const right = b[sort.key];
    // Periods without a ratio stay at the bottom in both directions.
    if (left === null || right === null) {
      return Number(left === null) - Number(right === null);
    }
    return sort.descending ? right - left : left - right;
  });
  const pageRows = rows.slice((page - 1) * perPage, page * perPage);

  const handleSort = (key: SortKey) => {
    setSort((current) => ({
      key,
      descending: current.key === key ? !current.descending : true,
    }));
    setPage(1);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Breakdown</CardTitle>
        <CardDescription>
          Totals per period, with the change from the period before
        </CardDescription>
        <CardAction>
          <Button variant="outline" size="sm" onClick={() => exportCsv(rows)}>
            <Download aria-hidden />
            Export CSV
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Table>
            <TableHeader>
              <TableRow>
                {COLUMNS.map((column) => {
                  const active = sort.key === column.key;
                  const direction = sort.descending
                    ? "descending"
                    : "ascending";
                  const ActiveIcon = sort.descending ? ArrowDown : ArrowUp;
                  const Icon = active ? ActiveIcon : ArrowUpDown;

                  return (
                    <TableHead
                      key={column.key}
                      aria-sort={active ? direction : "none"}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSort(column.key)}
                      >
                        {column.label}
                        <Icon aria-hidden />
                      </Button>
                    </TableHead>
                  );
                })}
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRows.map((row) => (
                <TableRow key={row.key}>
                  <TableCell>
                    <span className="px-2.5">{row.label}</span>
                  </TableCell>
                  {SERIES.map((key) => {
                    const change = row.changes[key];
                    return (
                      <TableCell key={key}>
                        <span className="px-2.5 tabular-nums">
                          {row[key].toLocaleString()}
                          {change !== null && (
                            <span className="ml-2 text-xs text-muted-foreground">
                              {formatPercent(change)}
                            </span>
                          )}
                        </span>
                      </TableCell>
                    );
                  })}
                  <TableCell>
                    <span className="px-2.5 tabular-nums">
                      {row.ratio?.toFixed(1) ?? "—"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <DataPagination
            page={page}
            perPage={perPage}
            totalPages={Math.ceil(rows.length / perPage)}
            onPageChange={setPage}
            onPerPageChange={setPerPage}
            pageSizeOptions={[12, 24, 48]}
          />
        </div>
      </CardContent>
    </Card>
  );
}
