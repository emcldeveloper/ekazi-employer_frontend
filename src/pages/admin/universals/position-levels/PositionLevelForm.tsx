import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { PositionLevel } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreatePositionLevel, useUpdatePositionLevel } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type PositionLevelFormValues = {
  name: string;
};

interface PositionLevelFormProps {
  positionLevel?: PositionLevel;
  onSuccess?: () => void;
}

const PositionLevelForm = ({ positionLevel, onSuccess }: PositionLevelFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PositionLevelFormValues>({
    defaultValues: {
      name: positionLevel?.name ?? "",
    },
  });

  const { mutate: createPositionLevel, isPending: isCreating } = useCreatePositionLevel();
  const { mutate: updatePositionLevel, isPending: isUpdating } = useUpdatePositionLevel();
  const isPending = isCreating || isUpdating;

  const onSubmit = (values: PositionLevelFormValues) => {
    const payload = { position_name: values.name };

    if (positionLevel) {
      updatePositionLevel(
        { id: positionLevel.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Position Level updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createPositionLevel(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Position Level created");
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

export default PositionLevelForm;
