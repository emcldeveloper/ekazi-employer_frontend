import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { College } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateCollege, useUpdateCollege } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type InstitutionFormValues = {
  college_name: string;
};

interface InstitutionFormProps {
  institution?: College;
  onSuccess?: () => void;
}

const InstitutionForm = ({ institution, onSuccess }: InstitutionFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InstitutionFormValues>({
    defaultValues: {
      college_name: institution?.college_name ?? "",
    },
  });

  const { mutate: createCollege, isPending: isCreating } = useCreateCollege();
  const { mutate: updateCollege, isPending: isUpdating } = useUpdateCollege();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: InstitutionFormValues) => {
    if (institution) {
      updateCollege(
        { id: institution.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Institution updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createCollege(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Institution created");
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
          <FieldLabel htmlFor="college_name">Name</FieldLabel>
          <Input
            id="college_name"
            aria-invalid={!!errors.college_name}
            {...register("college_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.college_name && <FieldError>{errors.college_name.message}</FieldError>}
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

export default InstitutionForm;
