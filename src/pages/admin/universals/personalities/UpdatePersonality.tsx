import { useState } from "react";
import type { Personality } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { PencilLine } from "lucide-react";
import PersonalityForm from "./PersonalityForm";

interface UpdatePersonalityProps {
  personality: Personality;
}

const UpdatePersonality = ({ personality }: UpdatePersonalityProps) => {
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
          <DialogTitle>Edit Personality</DialogTitle>
        </DialogHeader>
        <PersonalityForm personality={personality} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdatePersonality;
