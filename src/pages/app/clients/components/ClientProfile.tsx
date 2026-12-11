import type { ReactNode } from "react";
import DOMPurify from "dompurify";
import {
  Building2,
  Globe,
  Mail,
  MapPin,
  MapPinPenIcon,
  MessageSquare,
  Phone,
  PrinterIcon,
  Sparkle,
  UserRound,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import type { RecruiterClient } from "@/@types/clients";

type ClientProfileProps = {
  client: RecruiterClient;
  description?: string;
  location: string;
  website?: string;
  locationNotes?: string;
  extraCommunication?: string;
  contactName: string;
};

const IconBox = ({ children }: { children: ReactNode }) => (
  <div className="rounded-lg bg-primary/10 p-2 text-primary">{children}</div>
);

const SectionTitle = ({
  icon,
  title,
}: {
  icon?: ReactNode;
  title: string;
}) => (
  <div className="flex items-center gap-2">
    {icon && <IconBox>{icon}</IconBox>}
    <p className="text-base font-bold">{title}</p>
  </div>
);

const ContactItem = ({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) => (
  <div className="flex items-center gap-3">
    <IconBox>{icon}</IconBox>
    <div className="min-w-0">
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="break-words">{children}</div>
    </div>
  </div>
);

// pre-line keeps the line breaks of older plain-text values
const RichText = ({ html }: { html: string }) => (
  <div
    className="prose prose-sm max-w-none leading-7 whitespace-pre-line text-muted-foreground dark:prose-invert"
    dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }}
  />
);

const linkClass = "text-primary hover:underline";

const ClientProfile = ({
  client,
  description,
  location,
  website,
  locationNotes,
  extraCommunication,
  contactName,
}: ClientProfileProps) => {
  const companyType = client.company_type?.type_name ?? client.company_type?.name;

  return (
    <Card>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-4">
            <SectionTitle
              icon={<Building2 size={16} />}
              title="Business Information"
            />

            <div className="grid grid-cols-[140px_1fr] gap-y-3">
              <span className="font-medium">Business Name:</span>
              <span className="text-muted-foreground">
                {client.business || "—"}
              </span>

              <span className="font-medium">TIN:</span>
              <span className="text-muted-foreground">
                {client.tin || "—"}
              </span>

              <span className="font-medium">Industry:</span>
              <span className="text-muted-foreground">
                {client.industry?.name || "—"}
              </span>

              <span className="font-medium">Company Type:</span>
              <span className="text-muted-foreground">
                {companyType || "—"}
              </span>
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <SectionTitle icon={<Sparkle size={16} />} title="About Company" />
            <RichText html={description || "No description provided."} />
          </div>

          {(locationNotes || client.additional_info) && (
            <>
              <Separator />

              <div className="space-y-4">
                <SectionTitle
                  icon={<MapPinPenIcon size={16} />}
                  title="Location Notes"
                />
                <RichText html={locationNotes || "—"} />

                {client.additional_info && (
                  <div className="space-y-1">
                    <p className="font-medium">Additional Information</p>
                    <p className="leading-7 whitespace-pre-line text-muted-foreground">
                      {client.additional_info}
                    </p>
                  </div>
                )}
              </div>
            </>
          )}

          <Separator />

          <div className="space-y-4">
            <SectionTitle title="Contact Information" />

            <div className="grid gap-4 sm:grid-cols-2">
              <ContactItem icon={<UserRound size={16} />} label="Contact Person">
                <span>{contactName || "—"}</span>
              </ContactItem>

              <ContactItem icon={<Mail size={16} />} label="Email">
                {client.email ? (
                  <a href={`mailto:${client.email}`} className={linkClass}>
                    {client.email}
                  </a>
                ) : (
                  "—"
                )}
              </ContactItem>

              <ContactItem icon={<Phone size={16} />} label="Phone">
                {client.phone ? (
                  <a href={`tel:${client.phone}`} className={linkClass}>
                    {client.phone}
                  </a>
                ) : (
                  "—"
                )}
              </ContactItem>

              {client.fax && (
                <ContactItem icon={<PrinterIcon size={16} />} label="Phone 2 / Fax">
                  <a href={`tel:${client.fax}`} className={linkClass}>
                    {client.fax}
                  </a>
                </ContactItem>
              )}

              <ContactItem icon={<Globe size={16} />} label="Website">
                {website ? (
                  <a
                    href={website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {website}
                  </a>
                ) : (
                  "—"
                )}
              </ContactItem>

              <ContactItem icon={<MapPin size={16} />} label="Address">
                <span>{location || "—"}</span>
              </ContactItem>

              {extraCommunication && (
                <ContactItem
                  icon={<MessageSquare size={16} />}
                  label="Extra Communication"
                >
                  <span>{extraCommunication}</span>
                </ContactItem>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ClientProfile;
