import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import type { ApplicationStage } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useCreateApplicationStage, useUpdateApplicationStage } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type ApplicationStageFormValues = {
  stage_number: number;
  stage_code: string;
  stage_name: string;
  hide: boolean;
};

interface ApplicationStageFormProps {
  applicationStage?: ApplicationStage;
  onSuccess?: () => void;
}

const ApplicationStageForm = ({ applicationStage, onSuccess }: ApplicationStageFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ApplicationStageFormValues>({
    defaultValues: {
      stage_number: applicationStage?.stage_number,
      stage_code: applicationStage?.stage_code ?? "",
      stage_name: applicationStage?.stage_name ?? "",
      hide: Boolean(applicationStage?.hide),
    },
  });

  const { mutate: createApplicationStage, isPending: isCreating } =
    useCreateApplicationStage();
  const { mutate: updateApplicationStage, isPending: isUpdating } =
    useUpdateApplicationStage();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: ApplicationStageFormValues) => {
    if (applicationStage) {
      updateApplicationStage(
        { id: applicationStage.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Application Stage updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createApplicationStage(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Application Stage created");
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
          <FieldLabel htmlFor="stage_number">Stage number</FieldLabel>
          <Input
            id="stage_number"
            type="number"
            aria-invalid={!!errors.stage_number}
            {...register("stage_number", {
              valueAsNumber: true,
              required: "Stage number is required",
            })}
          />
          {errors.stage_number && <FieldError>{errors.stage_number.message}</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor="stage_code">Stage code</FieldLabel>
          <Input
            id="stage_code"
            aria-invalid={!!errors.stage_code}
            {...register("stage_code", {
              required: "Stage code is required",
              validate: (value) => !!value.trim() || "Stage code is required",
            })}
          />
          {errors.stage_code && <FieldError>{errors.stage_code.message}</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor="stage_name">Stage name</FieldLabel>
          <Input
            id="stage_name"
            aria-invalid={!!errors.stage_name}
            {...register("stage_name", {
              required: "Stage name is required",
              validate: (value) => !!value.trim() || "Stage name is required",
            })}
          />
          {errors.stage_name && <FieldError>{errors.stage_name.message}</FieldError>}
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="hide">Hidden</FieldLabel>
          <Controller
            name="hide"
            control={control}
            render={({ field }) => (
              <Switch
                id="hide"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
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

export default ApplicationStageForm;
