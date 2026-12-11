import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Tool } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateTool, useUpdateTool } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type ToolFormValues = {
  tool_name: string;
};

interface ToolFormProps {
  tool?: Tool;
  onSuccess?: () => void;
}

const ToolForm = ({ tool, onSuccess }: ToolFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ToolFormValues>({
    defaultValues: {
      tool_name: tool?.tool_name ?? "",
    },
  });

  const { mutate: createTool, isPending: isCreating } = useCreateTool();
  const { mutate: updateTool, isPending: isUpdating } = useUpdateTool();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: ToolFormValues) => {
    if (tool) {
      updateTool(
        { id: tool.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Tool updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createTool(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Tool created");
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
          <FieldLabel htmlFor="tool_name">Name</FieldLabel>
          <Input
            id="tool_name"
            aria-invalid={!!errors.tool_name}
            {...register("tool_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.tool_name && <FieldError>{errors.tool_name.message}</FieldError>}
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

export default ToolForm;
