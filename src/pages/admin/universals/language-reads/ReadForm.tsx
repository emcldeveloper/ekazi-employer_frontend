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
import { useCreateLanguageRead, useUpdateLanguageRead } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type ReadFormValues = {
  read_ability: string;
};

interface ReadFormProps {
  read?: SkillLevel;
  onSuccess?: () => void;
}

const ReadForm = ({ read, onSuccess }: ReadFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReadFormValues>({
    defaultValues: {
      read_ability: read?.name ?? "",
    },
  });

  const { mutate: createLanguageRead, isPending: isCreating } = useCreateLanguageRead();
  const { mutate: updateLanguageRead, isPending: isUpdating } = useUpdateLanguageRead();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: ReadFormValues) => {
    if (read) {
      updateLanguageRead(
        { id: read.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Language Read updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createLanguageRead(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Language Read created");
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
          <FieldLabel htmlFor="read_ability">Read Ability</FieldLabel>
          <Input
            id="read_ability"
            aria-invalid={!!errors.read_ability}
            {...register("read_ability", {
              required: "Read ability is required",
              validate: (value) => !!value.trim() || "Read ability is required",
            })}
          />
          {errors.read_ability && <FieldError>{errors.read_ability.message}</FieldError>}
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

export default ReadForm;
