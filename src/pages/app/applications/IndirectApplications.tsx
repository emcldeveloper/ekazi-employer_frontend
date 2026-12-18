import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import { Spinner } from "@/components/ui/spinner";
import { Badge } from "@/components/ui/badge";
import {
  Card,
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

import { capitalizeText, formatDate } from "@/utils/helpers";
import { useJob } from "@/hooks/jobs";
import { Button } from "@/components/ui/button";
import { useIndirectApplications } from "@/hooks/jobs/useIndirectApplications";
import { DataPagination } from "@/components/data-pagination";
import ViewIndirectApplication from "./components/ViewIndirectApplication";

const COLUMN_COUNT = 6;

const IndirectApplications = () => {
  const { id } = useParams();
  const jobId = Number(id);

  const navigate = useNavigate();

  // Job Details
  const { data: job } = useJob(jobId);

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const { data: applicationsData, isLoading } = useIndirectApplications({
    jobId,
    page,
    limit: perPage,
  });
  const applications = applicationsData?.data ?? [];
  const total = applicationsData?.total ?? 0;

  const title = job?.position?.name ?? applications[0]?.job?.name;

  return (
    <div>
      <Button variant="link" onClick={() => navigate(-1)} className="mb-2">
        <ArrowLeft /> Back
      </Button>

      <div className="md:col-span-2 space-y-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold">
              {title ? capitalizeText(title) : ""}
            </CardTitle>
            <CardDescription>
              Indirect applications ({total})
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Applicant Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Application Type</TableHead>
                  <TableHead>Applied Date</TableHead>
                  <TableHead>Documents</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={COLUMN_COUNT} className="h-40">
                      <div className="flex items-center justify-center">
                        <Spinner className="size-6" />
                      </div>
                    </TableCell>
                  </TableRow>
                ) : applications.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={COLUMN_COUNT}
                      className="h-40 text-center text-muted-foreground"
                    >
                      No applications found
                    </TableCell>
                  </TableRow>
                ) : (
                  applications.map((application) => (
                    <TableRow key={application.id}>
                      <TableCell>
                        {capitalizeText(application.applicant_name ?? "")}
                      </TableCell>
                      <TableCell>
                        {application.applicant_email ? (
                          <a
                            href={`mailto:${application.applicant_email}`}
                            className="hover:underline"
                          >
                            {application.applicant_email}
                          </a>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {application.phone ? (
                          <a
                            href={`tel:${application.phone}`}
                            className="hover:underline"
                          >
                            {application.phone}
                          </a>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {application.application_type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {formatDate(application.created_at)}
                      </TableCell>
                      <TableCell>
                        <ViewIndirectApplication application={application} />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {applications.length > 0 && (
              <DataPagination
                page={applicationsData?.page ?? page}
                perPage={perPage}
                totalPages={applicationsData?.totalPages ?? 1}
                onPageChange={setPage}
                onPerPageChange={setPerPage}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default IndirectApplications;
