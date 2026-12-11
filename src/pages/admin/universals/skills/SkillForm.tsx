import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { SkillLevel } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateKnowledge, useUpdateKnowledge } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type SkillFormValues = {
  knowledge_name: string;
};

interface SkillFormProps {
  skill?: SkillLevel;
  onSuccess?: () => void;
}

const SkillForm = ({ skill, onSuccess }: SkillFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SkillFormValues>({
    defaultValues: {
      knowledge_name: skill?.name ?? "",
    },
  });

  const { mutate: createKnowledge, isPending: isCreating } = useCreateKnowledge();
  const { mutate: updateKnowledge, isPending: isUpdating } = useUpdateKnowledge();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: SkillFormValues) => {
    if (skill) {
      updateKnowledge(
        { id: skill.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Skill updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createKnowledge(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Skill created");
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
          <FieldLabel htmlFor="knowledge_name">Name</FieldLabel>
          <Input
            id="knowledge_name"
            aria-invalid={!!errors.knowledge_name}
            {...register("knowledge_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.knowledge_name && <FieldError>{errors.knowledge_name.message}</FieldError>}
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

export default SkillForm;
