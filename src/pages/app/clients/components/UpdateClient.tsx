import { useState } from "react";
import { PencilLine } from "lucide-react";

import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

import { useIsMobile } from "@/hooks/use-mobile";
import ClientForm from "./ClientForm";

interface UpdateClientProps {
  clientId: number;
  /** Show a labelled button instead of an icon-only one. */
  withLabel?: boolean;
}

const UpdateClient = ({ clientId, withLabel = false }: UpdateClientProps) => {
  const isMobile = useIsMobile();

  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const trigger = withLabel ? (
    <Button variant="outline">
      <PencilLine /> Edit Client
    </Button>
  ) : (
    <Button size="sm" variant="secondary" aria-label="Edit client">
      <PencilLine />
    </Button>
  );

  const submitButton = (
    <Button type="submit" form="client-form" disabled={isSubmitting}>
      {isSubmitting ? "Saving..." : "Save Changes"}
    </Button>
  );

  // The form mounts only while open, so the client is fetched on demand.
  const form = (
    <ClientForm
      clientId={clientId}
      onSuccess={() => setOpen(false)}
      onLoadingChange={setIsSubmitting}
    />
  );

  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>{trigger}</DrawerTrigger>

        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Edit Client</DrawerTitle>
            <DrawerDescription>
              Update the client company and its contact person.
            </DrawerDescription>
          </DrawerHeader>

          <div className="flex-1 overflow-y-auto p-4">{form}</div>

          <DrawerFooter>{submitButton}</DrawerFooter>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>

      <SheetContent className="sm:max-w-3xl!">
        <SheetHeader>
          <SheetTitle>Edit Client</SheetTitle>
          <SheetDescription>
            Update the client company and its contact person.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 pb-6">{form}</div>

        <SheetFooter>{submitButton}</SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default UpdateClient;
