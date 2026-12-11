import { useState } from "react";
import { PencilLine } from "lucide-react";

import type { InterviewType } from "@/@types/applications";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import InterviewTypeForm from "./InterviewTypeForm";

interface UpdateInterviewTypeProps {
  interviewType: InterviewType;
}

const UpdateInterviewType = ({ interviewType }: UpdateInterviewTypeProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Edit interview type">
          <PencilLine />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Interview Type</DialogTitle>
        </DialogHeader>
        <InterviewTypeForm interviewType={interviewType} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateInterviewType;
