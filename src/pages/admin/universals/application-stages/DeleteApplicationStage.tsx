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
import { useDeleteApplicationStage } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

interface DeleteApplicationStageProps {
  id: number;
}

const DeleteApplicationStage = ({ id }: DeleteApplicationStageProps) => {
  const { mutate: removeApplicationStage, isPending } = useDeleteApplicationStage();

  const handleDelete = () => {
    removeApplicationStage(id, {
      onSuccess: (res) => {
        toast.success(res?.message || "Application Stage deleted");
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
          aria-label="Delete application stage"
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
          <AlertDialogTitle>Delete Application Stage?</AlertDialogTitle>
          <AlertDialogDescription>
            This will permanently delete this application stage.
            The hiring process depends on the existing stages, so removing one
            can break how applicants are moved between them.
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

export default DeleteApplicationStage;
