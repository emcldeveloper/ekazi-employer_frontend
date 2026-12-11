import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { EducationLevel } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateEducationLevel, useUpdateEducationLevel } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type EducationLevelFormValues = {
  education_level: string;
};

interface EducationLevelFormProps {
  educationLevel?: EducationLevel;
  onSuccess?: () => void;
}

const EducationLevelForm = ({ educationLevel, onSuccess }: EducationLevelFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EducationLevelFormValues>({
    defaultValues: {
      education_level: educationLevel?.education_level ?? "",
    },
  });

  const { mutate: createEducationLevel, isPending: isCreating } = useCreateEducationLevel();
  const { mutate: updateEducationLevel, isPending: isUpdating } = useUpdateEducationLevel();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: EducationLevelFormValues) => {
    if (educationLevel) {
      updateEducationLevel(
        { id: educationLevel.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Education Level updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createEducationLevel(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Education Level created");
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
          <FieldLabel htmlFor="education_level">Name</FieldLabel>
          <Input
            id="education_level"
            aria-invalid={!!errors.education_level}
            {...register("education_level", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.education_level && <FieldError>{errors.education_level.message}</FieldError>}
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

export default EducationLevelForm;
