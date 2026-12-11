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
import { useCreateLanguageUnderstand, useUpdateLanguageUnderstand } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type UnderstandFormValues = {
  understand_ability: string;
};

interface UnderstandFormProps {
  understand?: SkillLevel;
  onSuccess?: () => void;
}

const UnderstandForm = ({ understand, onSuccess }: UnderstandFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UnderstandFormValues>({
    defaultValues: {
      understand_ability: understand?.name ?? "",
    },
  });

  const { mutate: createLanguageUnderstand, isPending: isCreating } = useCreateLanguageUnderstand();
  const { mutate: updateLanguageUnderstand, isPending: isUpdating } = useUpdateLanguageUnderstand();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: UnderstandFormValues) => {
    if (understand) {
      updateLanguageUnderstand(
        { id: understand.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Language Understand updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createLanguageUnderstand(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Language Understand created");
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
          <FieldLabel htmlFor="understand_ability">Understand Ability</FieldLabel>
          <Input
            id="understand_ability"
            aria-invalid={!!errors.understand_ability}
            {...register("understand_ability", {
              required: "Understand ability is required",
              validate: (value) => !!value.trim() || "Understand ability is required",
            })}
          />
          {errors.understand_ability && <FieldError>{errors.understand_ability.message}</FieldError>}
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

export default UnderstandForm;
