import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  BriefcaseBusiness,
  Building2,
  Calendar,
  Factory,
  MapPin,
  UsersIcon,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { useClient, useClientJobs } from "@/hooks/clients";
import { useDebounce } from "@/hooks/useDebounce";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { PERMISSIONS } from "@/constants/role-permissions";
import type { RecruiterClient } from "@/@types/clients";
import type { Job } from "@/@types/job";
import { BASE_URL, DEFAULT_IMG, IMG_BASE } from "@/config/config";
import { capitalizeText, formatDate } from "@/utils/helpers";
import ApplicationsPipeline from "@/pages/admin/employers/components/ApplicationsPipeline";
import UpdateClient from "./UpdateClient";
import ClientJobs from "./ClientJobs";
import ClientProfile from "./ClientProfile";
import ClientApplicants from "./ClientApplicants";

const getDescription = (client: RecruiterClient) =>
  typeof client.description === "string"
    ? client.description
    : client.description?.text;

const getLocation = (client: RecruiterClient) =>
  [
    client.sub_location ?? client.address?.sub_location,
    client.region?.name ?? client.address?.region?.name,
    client.country?.name,
  ]
    .filter(Boolean)
    .join(", ");

const StatCard = ({ label, value }: { label: string; value: number }) => (
  <Card>
    <CardContent>
      <h3 className="font-semibold text-muted-foreground">{label}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </CardContent>
  </Card>
);

const ClientDetails = () => {
  const { clientId } = useParams();
  const id = Number(clientId);

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const { hasPermission } = useRolePermissions();

  const { data: client, isLoading, isError } = useClient(id);

  const {
    data: jobsData,
    isLoading: isLoadingJobs,
    isError: isJobsError,
  } = useClientJobs({
    clientId: id,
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
  const statistics = jobsData?.stats;

  if (isLoading) {
    return (
      <div className="flex h-80 items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (isError || !client) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Building2 />
          </EmptyMedia>
          <EmptyTitle>Client not found</EmptyTitle>
          <EmptyDescription>
            This client may have been deleted or you don&apos;t have access to
            it.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button asChild variant="outline">
            <Link to="/app/clients">Back to clients</Link>
          </Button>
        </EmptyContent>
      </Empty>
    );
  }

  const companyName = client.name ?? client.client_name ?? "";
  const location = getLocation(client);
  const contactName = [client.first_name, client.middle_name, client.last_name]
    .filter(Boolean)
    .join(" ");
  const primaryLogo = client?.logo
    ? `${BASE_URL}/${client?.logo}`
    : DEFAULT_IMG;
  const secondaryLogo = client?.logo
    ? `${IMG_BASE}/${client?.logo}`
    : DEFAULT_IMG;

  return (
    <div className="space-y-4">
      <div>
        <Button asChild variant="ghost" size="sm">
          <Link to="/app/clients">
            <ArrowLeftIcon /> Clients
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-10">
              <div className="w-30 shrink-0">
                <img
                  key={primaryLogo}
                  src={primaryLogo}
                  alt={companyName || "Company Logo"}
                  className="max-h-full max-w-full object-contain"
                  onError={({ currentTarget: img }) => {
                    const attempted = img.getAttribute("src");

                    if (attempted === DEFAULT_IMG) return;

                    img.src =
                      attempted === primaryLogo && secondaryLogo !== primaryLogo
                        ? secondaryLogo
                        : DEFAULT_IMG;
                  }}
                />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-3xl font-bold">{companyName}</h1>
                  {client.is_verified !== undefined && (
                    <Badge variant={client.is_verified ? "default" : "outline"}>
                      {client.is_verified ? "Verified" : "Unverified"}
                    </Badge>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {client.industry?.name && (
                    <Badge variant="secondary">
                      <Factory size={16} />
                      {client.industry.name}
                    </Badge>
                  )}

                  {client.company_size?.name && (
                    <Badge variant="secondary">
                      <UsersIcon size={16} />
                      {client.company_size.name}
                    </Badge>
                  )}

                  {client.founded_year && (
                    <Badge variant="secondary">
                      <Calendar size={16} />
                      Founded {formatDate(client.founded_year, "YYYY")}
                    </Badge>
                  )}

                  {client.business && (
                    <Badge variant="secondary">
                      <BriefcaseBusiness size={16} />
                      {capitalizeText(client.business)}
                    </Badge>
                  )}

                  {location && (
                    <Badge variant="secondary">
                      <MapPin size={16} />
                      {location}
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              {hasPermission(PERMISSIONS.EDIT_CLIENT) && (
                <UpdateClient clientId={id} withLabel />
              )}
              {hasPermission(PERMISSIONS.CREATE_CLIENT_JOB) && (
                <Button asChild>
                  <Link to={`/app/clients/${clientId}/jobs/create`}>
                    Create Job For Client
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* statistics */}
      <div className="grid auto-rows-min gap-4 md:grid-cols-5">
        <StatCard
          label="Total Jobs"
          value={
            statistics?.total_jobs ?? pagination?.total ?? jobsData?.total ?? 0
          }
        />
        <StatCard label="Published" value={statistics?.published_jobs ?? 0} />
        <StatCard
          label="Unpublished"
          value={statistics?.unpublished_jobs ?? 0}
        />
        <StatCard label="Active" value={statistics?.active_jobs ?? 0} />
        <StatCard label="Expired" value={statistics?.expired_jobs ?? 0} />
      </div>

      <div className="grid auto-rows-min gap-4 md:grid-cols-2">
        {/* Applications pipeline */}
        <ApplicationsPipeline data={client} />
        <ClientApplicants />
      </div>

      <Tabs defaultValue="jobs">
        <TabsList variant="line">
          <TabsTrigger value="jobs">Jobs</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <ClientProfile
            client={client}
            description={getDescription(client)}
            location={location}
            website={client.website ?? client.address?.website}
            locationNotes={
              client.location_notes ?? client.address?.location_notes
            }
            extraCommunication={
              client.extra_communication ?? client.address?.extra_communication
            }
            contactName={contactName}
          />
        </TabsContent>

        <TabsContent value="jobs">
          <ClientJobs
            clientId={id}
            jobs={jobs}
            isLoading={isLoadingJobs}
            isError={isJobsError}
            search={search}
            debouncedSearch={debouncedSearch}
            setSearch={setSearch}
            page={currentPage}
            setPage={setPage}
            perPage={currentLimit}
            setPerPage={setPerPage}
            totalPages={totalPages}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ClientDetails;
