import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Major } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateMajor, useUpdateMajor } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type MajorFormValues = {
  name: string;
};

interface MajorFormProps {
  major?: Major;
  onSuccess?: () => void;
}

const MajorForm = ({ major, onSuccess }: MajorFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MajorFormValues>({
    defaultValues: {
      name: major?.name ?? "",
    },
  });

  const { mutate: createMajor, isPending: isCreating } = useCreateMajor();
  const { mutate: updateMajor, isPending: isUpdating } = useUpdateMajor();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: MajorFormValues) => {
    if (major) {
      updateMajor(
        { id: major.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Major updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createMajor(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Major created");
          onSuccess?.();
        },
        onError: (err) => {
          toast.error(getErrorMessage(err));
        },
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            aria-invalid={!!errors.name}
            {...register("name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.name && <FieldError>{errors.name.message}</FieldError>}
        </Field>
      </FieldGroup>

      <div className="mt-4 flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save"}
        </Button>
      </div>
    </form>
  );
};

export default MajorForm;
