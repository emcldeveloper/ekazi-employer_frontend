import { Paperclip } from "lucide-react";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

import { useIsMobile } from "@/hooks/use-mobile";
import type { IndirectApplication } from "@/@types/applications";
import { capitalizeText, formatDate } from "@/utils/helpers";
import IndirectApplicationDetails from "./IndirectApplicationDetails";

interface ViewIndirectApplicationProps {
  application: IndirectApplication;
}

const ViewIndirectApplication = ({
  application,
}: ViewIndirectApplicationProps) => {
  const isMobile = useIsMobile();

  const name = capitalizeText(application.applicant_name?.trim() ?? "");
  const appliedOn = `Applied ${formatDate(application.created_at)}`;
  const documentCount = application.attachments?.length ?? 0;

  const trigger = (
    <Button size="xs" variant="outline">
      <Paperclip />
      {documentCount === 1 ? "1 file" : `${documentCount} files`}
    </Button>
  );

  if (isMobile) {
    return (
      <Drawer>
        <DrawerTrigger asChild>{trigger}</DrawerTrigger>

        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{name}</DrawerTitle>
            <DrawerDescription>{appliedOn}</DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto px-4 pb-6">
            <IndirectApplicationDetails application={application} />
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>{name}</SheetTitle>
          <SheetDescription>{appliedOn}</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 pb-6">
          <IndirectApplicationDetails application={application} />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ViewIndirectApplication;
