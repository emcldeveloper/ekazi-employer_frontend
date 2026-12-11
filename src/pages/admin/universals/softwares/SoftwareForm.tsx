import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Software } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateSoftware, useUpdateSoftware } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type SoftwareFormValues = {
  software_name: string;
};

interface SoftwareFormProps {
  software?: Software;
  onSuccess?: () => void;
}

const SoftwareForm = ({ software, onSuccess }: SoftwareFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SoftwareFormValues>({
    defaultValues: {
      software_name: software?.software_name ?? "",
    },
  });

  const { mutate: createSoftware, isPending: isCreating } = useCreateSoftware();
  const { mutate: updateSoftware, isPending: isUpdating } = useUpdateSoftware();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: SoftwareFormValues) => {
    if (software) {
      updateSoftware(
        { id: software.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Software updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createSoftware(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Software created");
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
          <FieldLabel htmlFor="software_name">Name</FieldLabel>
          <Input
            id="software_name"
            aria-invalid={!!errors.software_name}
            {...register("software_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.software_name && <FieldError>{errors.software_name.message}</FieldError>}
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

export default SoftwareForm;
