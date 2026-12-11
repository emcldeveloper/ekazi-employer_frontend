import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Industry } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateIndustry, useUpdateIndustry } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type IndustryFormValues = {
  industry_name: string;
};

interface IndustryFormProps {
  industry?: Industry;
  onSuccess?: () => void;
}

const IndustryForm = ({ industry, onSuccess }: IndustryFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IndustryFormValues>({
    defaultValues: {
      industry_name: industry?.name ?? "",
    },
  });

  const { mutate: createIndustry, isPending: isCreating } = useCreateIndustry();
  const { mutate: updateIndustry, isPending: isUpdating } = useUpdateIndustry();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: IndustryFormValues) => {
    if (industry) {
      updateIndustry(
        { id: industry.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Industry updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createIndustry(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Industry created");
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
          <FieldLabel htmlFor="industry_name">Name</FieldLabel>
          <Input
            id="industry_name"
            aria-invalid={!!errors.industry_name}
            {...register("industry_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.industry_name && <FieldError>{errors.industry_name.message}</FieldError>}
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

export default IndustryForm;
