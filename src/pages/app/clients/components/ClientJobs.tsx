import { useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DataPagination } from "@/components/data-pagination";

import { useClientJobs } from "@/hooks/clients";
import { useDebounce } from "@/hooks/useDebounce";
import type { Job } from "@/@types/job";
import { capitalizeText, formatDate } from "@/utils/helpers";

type ClientJobsProps = {
  clientId: number;
};

const ClientJobs = ({ clientId }: ClientJobsProps) => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const { data: jobsData, isLoading, isError } = useClientJobs({
    clientId,
    page,
    limit: perPage,
    search: debouncedSearch,
  });

  const jobs: Job[] = jobsData?.data ?? [];
  // Accept both pagination shapes used by this API (flat like /employer/jobs,
  // or nested like /recruiter/employers).
  const pagination = jobsData?.pagination;
  const currentPage = jobsData?.page ?? pagination?.page ?? page;
  const currentLimit = jobsData?.limit ?? pagination?.limit ?? perPage;
  const totalPages = jobsData?.totalPages ?? pagination?.total_pages ?? 1;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Jobs</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <InputGroup>
            <InputGroupInput
              placeholder="Search this client's jobs..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Deadline</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Applications</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5}>
                    <div className="flex h-32 items-center justify-center">
                      <Spinner />
                    </div>
                  </TableCell>
                </TableRow>
              ) : isError ? (
                <TableRow>
                  <TableCell colSpan={5}>
                    <p className="py-10 text-center text-muted-foreground">
                      This client&apos;s jobs could not be loaded.
                    </p>
                  </TableCell>
                </TableRow>
              ) : jobs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5}>
                    <div className="flex flex-col items-center gap-3 py-10 text-muted-foreground">
                      <p>
                        {debouncedSearch
                          ? "No jobs match your search."
                          : "No jobs have been created for this client yet."}
                      </p>
                      {!debouncedSearch && (
                        <Button asChild size="sm">
                          <Link to={`/app/clients/${clientId}/jobs/create`}>
                            Create Job For Client
                          </Link>
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                jobs.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>
                      {job.title ||
                        capitalizeText(job.position?.position_name) ||
                        "—"}
                    </TableCell>
                    <TableCell>{formatDate(job.dead_line)}</TableCell>
                    <TableCell>
                      {Number(job.published) === 1 ? (
                        <Badge>Published</Badge>
                      ) : (
                        <Badge variant="secondary">Unpublished</Badge>
                      )}
                    </TableCell>
                    <TableCell>{job.total_applicants ?? 0}</TableCell>
                    <TableCell>
                      <div className="flex justify-end">
                        <Button asChild variant="link" size="sm">
                          <Link to={`/app/jobs/${job.id}`}>View</Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {jobs.length > 0 && (
            <DataPagination
              page={currentPage}
              perPage={currentLimit}
              totalPages={totalPages}
              onPageChange={setPage}
              onPerPageChange={(value) => {
                setPerPage(value);
                setPage(1);
              }}
            />
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ClientJobs;
