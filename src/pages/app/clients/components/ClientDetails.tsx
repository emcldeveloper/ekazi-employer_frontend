import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeftIcon,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  FileText,
  Globe,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Spinner } from "@/components/ui/spinner";

import { useClient } from "@/hooks/clients";
import type { RecruiterClient } from "@/@types/clients";
import { BASE_URL } from "@/config/config";
import { formatDate } from "@/utils/helpers";
import UpdateClient from "./UpdateClient";
import ClientJobs from "./ClientJobs";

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

const InfoRow = ({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value?: ReactNode;
}) => (
  <div className="flex items-start gap-3">
    <span className="mt-0.5 text-muted-foreground">{icon}</span>
    <div className="min-w-0">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm break-word">{value || "—"}</p>
    </div>
  </div>
);

const ClientDetails = () => {
  const { clientId } = useParams();
  const { data: client, isLoading, isError } = useClient(Number(clientId));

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
  const description = getDescription(client);
  const location = getLocation(client);
  const website = client.website ?? client.address?.website;
  const locationNotes = client.location_notes ?? client.address?.location_notes;
  const extraCommunication =
    client.extra_communication ?? client.address?.extra_communication;
  const contactName = [client.first_name, client.middle_name, client.last_name]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm">
          <Link to="/app/clients">
            <ArrowLeftIcon /> Clients
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-muted">
            {client.logo ? (
              <img
                src={`${BASE_URL}/${client.logo}`}
                alt={`${companyName} logo`}
                className="h-full w-full object-cover"
              />
            ) : (
              <Building2 size={32} />
            )}
          </div>

          <div>
            <h1 className="text-2xl font-bold">{companyName}</h1>
            {client.industry?.name && (
              <p className="text-muted-foreground">{client.industry.name}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          {client.is_verified !== undefined && (
            <Badge variant={client.is_verified ? "default" : "secondary"}>
              {client.is_verified ? "Verified" : "Unverified"}
            </Badge>
          )}

          <UpdateClient clientId={client.clientId} withLabel />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Company Profile</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-6">
                {description && (
                  <p className="text-sm leading-7 whitespace-pre-line text-muted-foreground">
                    {description}
                  </p>
                )}

                <div className="grid gap-4 md:grid-cols-2">
                  <InfoRow
                    icon={<Globe size={16} />}
                    label="Website"
                    value={website}
                  />
                  <InfoRow
                    icon={<MapPin size={16} />}
                    label="Location"
                    value={location}
                  />
                  <InfoRow
                    icon={<Users size={16} />}
                    label="Company Size"
                    value={client.company_size?.name}
                  />
                  <InfoRow
                    icon={<CalendarDays size={16} />}
                    label="Founded"
                    value={formatDate(client.founded_year, "YYYY")}
                  />
                  <InfoRow
                    icon={<BriefcaseBusiness size={16} />}
                    label="Business Type"
                    value={client.business}
                  />
                  <InfoRow
                    icon={<Building2 size={16} />}
                    label="Company Type"
                    value={
                      client.company_type?.type_name ??
                      client.company_type?.name
                    }
                  />
                  <InfoRow
                    icon={<FileText size={16} />}
                    label="TIN Number"
                    value={client.tin}
                  />
                  <InfoRow
                    icon={<Phone size={16} />}
                    label="Phone 2 / Fax"
                    value={client.fax}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {(locationNotes || extraCommunication || client.additional_info) && (
            <Card>
              <CardHeader>
                <CardTitle>Additional Details</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {locationNotes && (
                    <InfoRow
                      icon={<MapPin size={16} />}
                      label="Location Notes"
                      value={locationNotes}
                    />
                  )}
                  {extraCommunication && (
                    <InfoRow
                      icon={<Mail size={16} />}
                      label="Extra Communication"
                      value={extraCommunication}
                    />
                  )}
                  {client.additional_info && (
                    <InfoRow
                      icon={<FileText size={16} />}
                      label="Additional Information"
                      value={client.additional_info}
                    />
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          <ClientJobs clientId={Number(clientId)} />
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                <Button asChild className="w-full">
                  <Link to={`/app/clients/${clientId}/jobs/create`}>
                    Create Job For Client
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Primary Contact</CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                <h3 className="font-semibold">{contactName || "—"}</h3>

                <InfoRow
                  icon={<Mail size={16} />}
                  label="Email"
                  value={
                    client.email && (
                      <a href={`mailto:${client.email}`}>{client.email}</a>
                    )
                  }
                />
                <InfoRow
                  icon={<Phone size={16} />}
                  label="Phone"
                  value={
                    client.phone && (
                      <a href={`tel:${client.phone}`}>{client.phone}</a>
                    )
                  }
                />

                {client.created_at && (
                  <p className="text-xs text-muted-foreground">
                    Added {formatDate(client.created_at)}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ClientDetails;
