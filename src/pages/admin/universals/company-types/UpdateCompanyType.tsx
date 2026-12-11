import { useState } from "react";
import { PencilLine } from "lucide-react";

import type { CompanyType } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import CompanyTypeForm from "./CompanyTypeForm";

interface UpdateCompanyTypeProps {
  companyType: CompanyType;
}

const UpdateCompanyType = ({ companyType }: UpdateCompanyTypeProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Edit company type">
          <PencilLine />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Company Type</DialogTitle>
        </DialogHeader>
        <CompanyTypeForm companyType={companyType} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateCompanyType;
