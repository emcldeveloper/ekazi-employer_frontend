import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Position } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreatePosition, useUpdatePosition } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type PositionFormValues = {
  position_name: string;
};

interface PositionFormProps {
  position?: Position;
  onSuccess?: () => void;
}

const PositionForm = ({ position, onSuccess }: PositionFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PositionFormValues>({
    defaultValues: {
      position_name: position?.position_name ?? position?.name ?? "",
    },
  });

  const { mutate: createPosition, isPending: isCreating } = useCreatePosition();
  const { mutate: updatePosition, isPending: isUpdating } = useUpdatePosition();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: PositionFormValues) => {
    if (position) {
      updatePosition(
        { id: position.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Position updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createPosition(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Position created");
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
          <FieldLabel htmlFor="position_name">Name</FieldLabel>
          <Input
            id="position_name"
            aria-invalid={!!errors.position_name}
            {...register("position_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.position_name && <FieldError>{errors.position_name.message}</FieldError>}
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

export default PositionForm;
