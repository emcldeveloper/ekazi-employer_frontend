import type { Dispatch, SetStateAction } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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

import type { Job } from "@/@types/job";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { PERMISSIONS } from "@/constants/role-permissions";
import {
  capitalizeText,
  formatDate,
  getTotalApplications,
} from "@/utils/helpers";

type ClientJobsProps = {
  clientId: number;
  jobs: Job[];
  isLoading: boolean;
  isError: boolean;

  search: string;
  debouncedSearch: string;
  setSearch: Dispatch<SetStateAction<string>>;

  page: number;
  setPage: Dispatch<SetStateAction<number>>;

  perPage: number;
  setPerPage: Dispatch<SetStateAction<number>>;

  totalPages: number;
};

const ClientJobs = ({
  clientId,
  jobs,
  isLoading,
  isError,
  search,
  debouncedSearch,
  setSearch,
  page,
  setPage,
  perPage,
  setPerPage,
  totalPages,
}: ClientJobsProps) => {
  const { hasPermission } = useRolePermissions();

  return (
    <Card>
      <CardContent>
        <div className="space-y-4">
          <div className="max-w-md">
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
          </div>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Created At</TableHead>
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
                  <TableCell colSpan={6}>
                    <div className="flex h-40 items-center justify-center">
                      <Spinner />
                    </div>
                  </TableCell>
                </TableRow>
              ) : isError ? (
                <TableRow>
                  <TableCell colSpan={6}>
                    <p className="py-10 text-center text-muted-foreground">
                      This client&apos;s jobs could not be loaded.
                    </p>
                  </TableCell>
                </TableRow>
              ) : jobs.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6}>
                    <div className="flex flex-col items-center gap-3 py-10 text-muted-foreground">
                      <p>
                        {debouncedSearch
                          ? "No jobs match your search."
                          : "No jobs have been created for this client yet."}
                      </p>
                      {!debouncedSearch &&
                        hasPermission(PERMISSIONS.CREATE_CLIENT_JOB) && (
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
                    <TableCell>{capitalizeText(job.position?.name)}</TableCell>
                    <TableCell>{formatDate(job.created_at)}</TableCell>
                    <TableCell>{formatDate(job.dead_line)}</TableCell>
                    <TableCell>
                      {Number(job.published) === 1 ? (
                        <Badge>Published</Badge>
                      ) : (
                        <Badge variant="secondary">Unpublished</Badge>
                      )}
                    </TableCell>
                    <TableCell>{getTotalApplications(job)}</TableCell>
                    <TableCell>
                      <div className="flex justify-end">
                        {hasPermission(PERMISSIONS.VIEW_JOBS) && (
                          <Button asChild variant="link" size="sm">
                            <Link
                              to={`/app/clients/${clientId}/jobs/${job.id}`}
                            >
                              View
                            </Link>
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {jobs.length > 0 && (
            <DataPagination
              page={page}
              perPage={perPage}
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
