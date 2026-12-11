import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Culture } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateCulture, useUpdateCulture } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type CultureFormValues = {
  culture_name: string;
};

interface CultureFormProps {
  culture?: Culture;
  onSuccess?: () => void;
}

const CultureForm = ({ culture, onSuccess }: CultureFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CultureFormValues>({
    defaultValues: {
      culture_name: culture?.culture_name ?? "",
    },
  });

  const { mutate: createCulture, isPending: isCreating } = useCreateCulture();
  const { mutate: updateCulture, isPending: isUpdating } = useUpdateCulture();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: CultureFormValues) => {
    if (culture) {
      updateCulture(
        { id: culture.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Culture updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createCulture(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Culture created");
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
          <FieldLabel htmlFor="culture_name">Name</FieldLabel>
          <Input
            id="culture_name"
            aria-invalid={!!errors.culture_name}
            {...register("culture_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.culture_name && <FieldError>{errors.culture_name.message}</FieldError>}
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

export default CultureForm;
