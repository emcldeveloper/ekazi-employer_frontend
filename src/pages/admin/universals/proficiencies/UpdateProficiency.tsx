import { useState } from "react";
import type { Proficiency } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { PencilLine } from "lucide-react";
import ProficiencyForm from "./ProficiencyForm";

interface UpdateProficiencyProps {
  proficiency: Proficiency;
}

const UpdateProficiency = ({ proficiency }: UpdateProficiencyProps) => {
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
          <DialogTitle>Edit Proficiency</DialogTitle>
        </DialogHeader>
        <ProficiencyForm proficiency={proficiency} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProficiency;
