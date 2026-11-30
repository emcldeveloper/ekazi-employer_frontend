import { useState } from "react";
import { PlusIcon } from "lucide-react";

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

const CreateClient = () => {
  const isMobile = useIsMobile();

  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const trigger = (
    <Button>
      <PlusIcon size={16} /> Add Client
    </Button>
  );

  const submitButton = (
    <Button type="submit" form="client-form" disabled={isSubmitting}>
      {isSubmitting ? "Saving..." : "Save Client"}
    </Button>
  );

  const form = (
    <ClientForm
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
            <DrawerTitle>Add Client</DrawerTitle>
            <DrawerDescription>
              Register a new client company and its contact person.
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
          <SheetTitle>Add Client</SheetTitle>
          <SheetDescription>
            Register a new client company and its contact person.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4 pb-6">{form}</div>

        <SheetFooter>{submitButton}</SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default CreateClient;
