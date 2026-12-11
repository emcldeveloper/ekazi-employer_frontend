import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { SalaryRange } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateSalaryRange, useUpdateSalaryRange } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type RangeFormValues = {
  low: number;
  high: number;
};

interface RangeFormProps {
  salaryRange?: SalaryRange;
  onSuccess?: () => void;
}

const RangeForm = ({ salaryRange, onSuccess }: RangeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RangeFormValues>({
    defaultValues: {
      low: salaryRange?.low,
      high: salaryRange?.high,
    },
  });

  const { mutate: createSalaryRange, isPending: isCreating } = useCreateSalaryRange();
  const { mutate: updateSalaryRange, isPending: isUpdating } = useUpdateSalaryRange();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: RangeFormValues) => {
    if (salaryRange) {
      updateSalaryRange(
        { id: salaryRange.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Salary Range updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createSalaryRange(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Salary Range created");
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
          <FieldLabel htmlFor="low">Minimum salary</FieldLabel>
          <Input
            id="low"
            type="number"
            min={0}
            step="any"
            aria-invalid={!!errors.low}
            {...register("low", {
              valueAsNumber: true,
              required: "Minimum salary is required",
              min: { value: 0, message: "Minimum salary cannot be negative" },
            })}
          />
          {errors.low && <FieldError>{errors.low.message}</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor="high">Maximum salary</FieldLabel>
          <Input
            id="high"
            type="number"
            min={0}
            step="any"
            aria-invalid={!!errors.high}
            {...register("high", {
              valueAsNumber: true,
              required: "Maximum salary is required",
              validate: (value, values) =>
                value >= values.low ||
                "Maximum salary cannot be below the minimum",
            })}
          />
          {errors.high && <FieldError>{errors.high.message}</FieldError>}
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

export default RangeForm;
