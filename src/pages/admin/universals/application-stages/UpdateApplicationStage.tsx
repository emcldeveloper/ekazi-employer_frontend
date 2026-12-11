import { useState } from "react";
import { PencilLine } from "lucide-react";

import type { ApplicationStage } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import ApplicationStageForm from "./ApplicationStageForm";

interface UpdateApplicationStageProps {
  applicationStage: ApplicationStage;
}

const UpdateApplicationStage = ({ applicationStage }: UpdateApplicationStageProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Edit application stage">
          <PencilLine />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Application Stage</DialogTitle>
        </DialogHeader>
        <ApplicationStageForm applicationStage={applicationStage} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateApplicationStage;
