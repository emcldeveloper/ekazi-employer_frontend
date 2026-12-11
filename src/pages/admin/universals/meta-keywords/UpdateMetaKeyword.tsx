import { useState } from "react";
import { PencilLine } from "lucide-react";

import type { MetaKeywordData } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import MetaKeywordForm from "./MetaKeywordForm";

interface UpdateMetaKeywordProps {
  metaKeyword: MetaKeywordData;
}

const UpdateMetaKeyword = ({ metaKeyword }: UpdateMetaKeywordProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Edit meta keyword">
          <PencilLine />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Meta Keyword</DialogTitle>
        </DialogHeader>
        <MetaKeywordForm metaKeyword={metaKeyword} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
};

export default UpdateMetaKeyword;
