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
import { useCreateLanguageWrite, useUpdateLanguageWrite } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type WriteFormValues = {
  write_ability: string;
};

interface WriteFormProps {
  write?: SkillLevel;
  onSuccess?: () => void;
}

const WriteForm = ({ write, onSuccess }: WriteFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WriteFormValues>({
    defaultValues: {
      write_ability: write?.name ?? "",
    },
  });

  const { mutate: createLanguageWrite, isPending: isCreating } = useCreateLanguageWrite();
  const { mutate: updateLanguageWrite, isPending: isUpdating } = useUpdateLanguageWrite();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: WriteFormValues) => {
    if (write) {
      updateLanguageWrite(
        { id: write.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Language Write updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createLanguageWrite(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Language Write created");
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
          <FieldLabel htmlFor="write_ability">Write Ability</FieldLabel>
          <Input
            id="write_ability"
            aria-invalid={!!errors.write_ability}
            {...register("write_ability", {
              required: "Write ability is required",
              validate: (value) => !!value.trim() || "Write ability is required",
            })}
          />
          {errors.write_ability && <FieldError>{errors.write_ability.message}</FieldError>}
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

export default WriteForm;
