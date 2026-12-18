import { ExternalLink, FileText, FolderOpen, Mail, Phone } from "lucide-react";

import type {
  IndirectApplication,
  IndirectApplicationAttachment,
} from "@/@types/applications";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Attachment,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { getFileExtension, getLegacyFileUrl } from "@/utils/file-helpers";

const getAttachmentName = (attachment: IndirectApplicationAttachment) =>
  attachment.original_name?.trim() ||
  attachment.file_path.split("/").pop() ||
  "Document";

interface IndirectApplicationDetailsProps {
  application: IndirectApplication;
}

const IndirectApplicationDetails = ({
  application,
}: IndirectApplicationDetailsProps) => {
  const attachments = application.attachments ?? [];
  const email = application.applicant_email?.trim();
  const phone = application.phone?.trim();

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">Contact</h3>
        <div className="flex flex-col items-start gap-2">
          {email && (
            <Button variant="link" size="sm" asChild>
              <a href={`mailto:${email}`}>
                <Mail /> {email}
              </a>
            </Button>
          )}
          {phone && (
            <Button variant="link" size="sm" asChild>
              <a href={`tel:${phone.replace(/\s+/g, "")}`}>
                <Phone /> {phone}
              </a>
            </Button>
          )}
          <Badge variant="secondary">{application.application_type}</Badge>
        </div>
      </section>

      {application.notes && (
        <section className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">Notes</h3>
          <p className="text-sm whitespace-pre-wrap">{application.notes}</p>
        </section>
      )}

      <section className="space-y-3">
        <h3 className="text-sm font-medium text-muted-foreground">
          Documents ({attachments.length})
        </h3>

        {attachments.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FolderOpen />
              </EmptyMedia>
              <EmptyTitle>No documents</EmptyTitle>
              <EmptyDescription>
                This applicant did not submit any documents.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="flex flex-col gap-2">
            {attachments.map((attachment) => {
              const name = getAttachmentName(attachment);
              const extension = getFileExtension(name);

              return (
                <li key={attachment.id} className="min-w-0">
                  <Attachment size="sm">
                    <AttachmentMedia>
                      <FileText />
                    </AttachmentMedia>
                    <AttachmentContent>
                      <AttachmentTitle title={name}>{name}</AttachmentTitle>
                      <AttachmentDescription>
                        {extension.toUpperCase() || "File"}
                      </AttachmentDescription>
                    </AttachmentContent>
                    <AttachmentActions>
                      <Button variant="ghost" size="xs" asChild>
                        <a
                          href={getLegacyFileUrl(attachment.file_path)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${name} in a new tab`}
                        >
                          View <ExternalLink />
                        </a>
                      </Button>
                    </AttachmentActions>
                  </Attachment>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};

export default IndirectApplicationDetails;
