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
import { useCreateLanguageSpeak, useUpdateLanguageSpeak } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type SpeakFormValues = {
  speak_ability: string;
};

interface SpeakFormProps {
  speak?: SkillLevel;
  onSuccess?: () => void;
}

const SpeakForm = ({ speak, onSuccess }: SpeakFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SpeakFormValues>({
    defaultValues: {
      speak_ability: speak?.name ?? "",
    },
  });

  const { mutate: createLanguageSpeak, isPending: isCreating } = useCreateLanguageSpeak();
  const { mutate: updateLanguageSpeak, isPending: isUpdating } = useUpdateLanguageSpeak();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: SpeakFormValues) => {
    if (speak) {
      updateLanguageSpeak(
        { id: speak.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Language Speak updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createLanguageSpeak(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Language Speak created");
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
          <FieldLabel htmlFor="speak_ability">Speak Ability</FieldLabel>
          <Input
            id="speak_ability"
            aria-invalid={!!errors.speak_ability}
            {...register("speak_ability", {
              required: "Speak ability is required",
              validate: (value) => !!value.trim() || "Speak ability is required",
            })}
          />
          {errors.speak_ability && <FieldError>{errors.speak_ability.message}</FieldError>}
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

export default SpeakForm;
