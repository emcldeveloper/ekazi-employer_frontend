import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { JobType } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateJobType, useUpdateJobType } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type JobTypeFormValues = {
  type_name: string;
};

interface JobTypeFormProps {
  jobType?: JobType;
  onSuccess?: () => void;
}

const JobTypeForm = ({ jobType, onSuccess }: JobTypeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JobTypeFormValues>({
    defaultValues: {
      type_name: jobType?.type_name ?? "",
    },
  });

  const { mutate: createJobType, isPending: isCreating } = useCreateJobType();
  const { mutate: updateJobType, isPending: isUpdating } = useUpdateJobType();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: JobTypeFormValues) => {
    if (jobType) {
      updateJobType(
        { id: jobType.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Job Type updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createJobType(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Job Type created");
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
          <FieldLabel htmlFor="type_name">Name</FieldLabel>
          <Input
            id="type_name"
            aria-invalid={!!errors.type_name}
            {...register("type_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.type_name && <FieldError>{errors.type_name.message}</FieldError>}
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

export default JobTypeForm;
