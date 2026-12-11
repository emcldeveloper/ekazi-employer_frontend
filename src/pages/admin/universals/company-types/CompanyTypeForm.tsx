import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { CompanyType } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateCompanyType, useUpdateCompanyType } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type CompanyTypeFormValues = {
  type_name: string;
};

interface CompanyTypeFormProps {
  companyType?: CompanyType;
  onSuccess?: () => void;
}

const CompanyTypeForm = ({ companyType, onSuccess }: CompanyTypeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CompanyTypeFormValues>({
    defaultValues: {
      type_name: companyType?.type_name ?? "",
    },
  });

  const { mutate: createCompanyType, isPending: isCreating } =
    useCreateCompanyType();
  const { mutate: updateCompanyType, isPending: isUpdating } =
    useUpdateCompanyType();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: CompanyTypeFormValues) => {
    if (companyType) {
      updateCompanyType(
        { id: companyType.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Company Type updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createCompanyType(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Company Type created");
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

export default CompanyTypeForm;
