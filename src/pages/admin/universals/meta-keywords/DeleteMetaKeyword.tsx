import { Trash2Icon } from "lucide-react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useDeleteMetaKeyword } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

interface DeleteMetaKeywordProps {
  id: number;
}

const DeleteMetaKeyword = ({ id }: DeleteMetaKeywordProps) => {
  const { mutate: removeMetaKeyword, isPending } = useDeleteMetaKeyword();

  const handleDelete = () => {
    removeMetaKeyword(id, {
      onSuccess: (res) => {
        toast.success(res?.message || "Meta Keyword deleted");
      },
      onError: (err) => {
        toast.error(getErrorMessage(err));
      },
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          size="icon-sm"
          aria-label="Delete meta keyword"
          disabled={isPending}
        >
          <Trash2Icon />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>Delete Meta Keyword?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete this meta keyword.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel variant="outline">Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={handleDelete}>
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteMetaKeyword;
