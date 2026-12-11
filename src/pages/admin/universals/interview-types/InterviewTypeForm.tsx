import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { InterviewType } from "@/@types/applications";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateInterviewType, useUpdateInterviewType } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type InterviewTypeFormValues = {
  name: string;
};

interface InterviewTypeFormProps {
  interviewType?: InterviewType;
  onSuccess?: () => void;
}

const InterviewTypeForm = ({ interviewType, onSuccess }: InterviewTypeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InterviewTypeFormValues>({
    defaultValues: {
      name: interviewType?.name ?? "",
    },
  });

  const { mutate: createInterviewType, isPending: isCreating } =
    useCreateInterviewType();
  const { mutate: updateInterviewType, isPending: isUpdating } =
    useUpdateInterviewType();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: InterviewTypeFormValues) => {
    if (interviewType) {
      updateInterviewType(
        { id: interviewType.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Interview Type updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createInterviewType(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Interview Type created");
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

export default InterviewTypeForm;
