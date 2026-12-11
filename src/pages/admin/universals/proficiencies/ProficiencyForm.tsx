import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Proficiency } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateProficiency, useUpdateProficiency } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type ProficiencyFormValues = {
  proficiency_name: string;
};

interface ProficiencyFormProps {
  proficiency?: Proficiency;
  onSuccess?: () => void;
}

const ProficiencyForm = ({ proficiency, onSuccess }: ProficiencyFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProficiencyFormValues>({
    defaultValues: {
      proficiency_name: proficiency?.name ?? "",
    },
  });

  const { mutate: createProficiency, isPending: isCreating } = useCreateProficiency();
  const { mutate: updateProficiency, isPending: isUpdating } = useUpdateProficiency();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: ProficiencyFormValues) => {
    if (proficiency) {
      updateProficiency(
        { id: proficiency.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Proficiency updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createProficiency(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Proficiency created");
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
          <FieldLabel htmlFor="proficiency_name">Name</FieldLabel>
          <Input
            id="proficiency_name"
            aria-invalid={!!errors.proficiency_name}
            {...register("proficiency_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.proficiency_name && <FieldError>{errors.proficiency_name.message}</FieldError>}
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

export default ProficiencyForm;
