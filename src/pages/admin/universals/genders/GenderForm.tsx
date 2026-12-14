import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Gender } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateGender, useUpdateGender } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type GenderFormValues = {
  gender_name: string;
};

interface GenderFormProps {
  gender?: Gender;
  onSuccess?: () => void;
}

const GenderForm = ({ gender, onSuccess }: GenderFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GenderFormValues>({
    defaultValues: {
      gender_name: gender?.name ?? "",
    },
  });

  const { mutate: createGender, isPending: isCreating } = useCreateGender();
  const { mutate: updateGender, isPending: isUpdating } = useUpdateGender();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: GenderFormValues) => {
    if (gender) {
      updateGender(
        { id: gender.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Gender updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createGender(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Gender created");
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
          <FieldLabel htmlFor="gender_name">Name</FieldLabel>
          <Input
            id="gender_name"
            aria-invalid={!!errors.gender_name}
            {...register("gender_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.gender_name && (
            <FieldError>{errors.gender_name.message}</FieldError>
          )}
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

export default GenderForm;
