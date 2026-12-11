import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { CompanySize } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateCompanySize, useUpdateCompanySize } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type CompanySizeFormValues = {
  name: string;
};

interface CompanySizeFormProps {
  companySize?: CompanySize;
  onSuccess?: () => void;
}

const CompanySizeForm = ({ companySize, onSuccess }: CompanySizeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanySizeFormValues>({
    defaultValues: {
      name: companySize?.name ?? "",
    },
  });

  const { mutate: createCompanySize, isPending: isCreating } =
    useCreateCompanySize();
  const { mutate: updateCompanySize, isPending: isUpdating } =
    useUpdateCompanySize();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: CompanySizeFormValues) => {
    if (companySize) {
      updateCompanySize(
        { id: companySize.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Company Size updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createCompanySize(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Company Size created");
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

export default CompanySizeForm;
