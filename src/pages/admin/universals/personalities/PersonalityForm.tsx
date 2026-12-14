import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Personality } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreatePersonality, useUpdatePersonality } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type PersonalityFormValues = {
  personality_name: string;
};

interface PersonalityFormProps {
  personality?: Personality;
  onSuccess?: () => void;
}

const PersonalityForm = ({ personality, onSuccess }: PersonalityFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalityFormValues>({
    defaultValues: {
      personality_name: personality?.personality_name ?? personality?.name ?? "",
    },
  });

  const { mutate: createPersonality, isPending: isCreating } = useCreatePersonality();
  const { mutate: updatePersonality, isPending: isUpdating } = useUpdatePersonality();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: PersonalityFormValues) => {
    if (personality) {
      updatePersonality(
        { id: personality.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Personality updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createPersonality(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Personality created");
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
          <FieldLabel htmlFor="personality_name">Name</FieldLabel>
          <Input
            id="personality_name"
            aria-invalid={!!errors.personality_name}
            {...register("personality_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.personality_name && <FieldError>{errors.personality_name.message}</FieldError>}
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

export default PersonalityForm;
