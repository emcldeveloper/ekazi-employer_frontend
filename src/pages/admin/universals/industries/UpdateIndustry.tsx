import { useState } from "react";
import type { Industry } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { PencilLine } from "lucide-react";
import IndustryForm from "./IndustryForm";

interface UpdateIndustryProps {
  industry: Industry;
}

const UpdateIndustry = ({ industry }: UpdateIndustryProps) => {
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
          <DialogTitle>Edit Industry</DialogTitle>
        </DialogHeader>
        <IndustryForm industry={industry} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateIndustry;
