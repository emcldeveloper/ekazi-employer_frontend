import { useState } from "react";
import type { SkillLevel } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { PencilLine } from "lucide-react";
import UnderstandForm from "./UnderstandForm";

interface UpdateUnderstandProps {
  understand: SkillLevel;
}

const UpdateUnderstand = ({ understand }: UpdateUnderstandProps) => {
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
          <DialogTitle>Edit Language Understand</DialogTitle>
        </DialogHeader>
        <UnderstandForm understand={understand} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateUnderstand;
