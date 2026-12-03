import { UsersIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { BASE_URL } from "@/config/config";
import { formatDate } from "@/utils/helpers";

// TODO: replace with the API type once the client applicants endpoint exists.
export interface ClientApplicant {
  id: number;
  name: string;
  avatar?: string | null;
  job_title?: string;
  stage?: string;
  applied_at?: string;
}

const MAX_APPLICANTS = 5;

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

const ClientApplicants = ({
  applicants = [],
}: {
  applicants?: ClientApplicant[];
}) => {
  const latest = applicants.slice(0, MAX_APPLICANTS);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Applicants</CardTitle>
        <CardDescription>
          The last {MAX_APPLICANTS} applicants to this client&apos;s jobs
        </CardDescription>
      </CardHeader>
      <CardContent>
        {latest.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <UsersIcon />
              </EmptyMedia>
              <EmptyTitle>No applicants yet</EmptyTitle>
              <EmptyDescription>
                Applicants to this client&apos;s jobs will appear here.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="divide-y divide-border">
            {latest.map((applicant) => (
              <li
                key={applicant.id}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <Avatar>
                  {applicant.avatar && (
                    <AvatarImage
                      src={`${BASE_URL}/${applicant.avatar}`}
                      alt={applicant.name}
                    />
                  )}
                  <AvatarFallback>{getInitials(applicant.name)}</AvatarFallback>
                </Avatar>

                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{applicant.name}</p>
                  {applicant.job_title && (
                    <p className="truncate text-sm text-muted-foreground">
                      {applicant.job_title}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  {applicant.stage && (
                    <Badge variant="secondary">{applicant.stage}</Badge>
                  )}
                  {applicant.applied_at && (
                    <span className="text-xs text-muted-foreground">
                      {formatDate(applicant.applied_at)}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};

export default ClientApplicants;
