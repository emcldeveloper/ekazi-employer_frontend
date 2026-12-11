import { useState } from "react";
import type { EducationLevel } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { PencilLine } from "lucide-react";
import EducationLevelForm from "./EducationLevelForm";

interface UpdateEducationLevelProps {
  educationLevel: EducationLevel;
}

const UpdateEducationLevel = ({ educationLevel }: UpdateEducationLevelProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="text-Orange">
          <PencilLine />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Education Level</DialogTitle>
        </DialogHeader>
        <EducationLevelForm educationLevel={educationLevel} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateEducationLevel;
