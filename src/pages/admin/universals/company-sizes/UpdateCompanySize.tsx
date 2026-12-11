import { useState } from "react";
import { PencilLine } from "lucide-react";

import type { CompanySize } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CompanySizeForm from "./CompanySizeForm";

interface UpdateCompanySizeProps {
  companySize: CompanySize;
}

const UpdateCompanySize = ({ companySize }: UpdateCompanySizeProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Edit company size">
          <PencilLine />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Company Size</DialogTitle>
        </DialogHeader>
        <CompanySizeForm companySize={companySize} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateCompanySize;
