import { useState } from "react";
import type { PositionLevel } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { PencilLine } from "lucide-react";
import PositionLevelForm from "./PositionLevelForm";

interface UpdatePositionLevelProps {
  positionLevel: PositionLevel;
}

const UpdatePositionLevel = ({ positionLevel }: UpdatePositionLevelProps) => {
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
          <DialogTitle>Edit Position Level</DialogTitle>
        </DialogHeader>
        <PositionLevelForm positionLevel={positionLevel} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdatePositionLevel;
