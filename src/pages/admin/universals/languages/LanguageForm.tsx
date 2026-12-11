import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Language } from "@/@types/language";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateLanguage, useUpdateLanguage } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type LanguageFormValues = {
  language_name: string;
};

interface LanguageFormProps {
  language?: Language;
  onSuccess?: () => void;
}

const LanguageForm = ({ language, onSuccess }: LanguageFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LanguageFormValues>({
    defaultValues: {
      language_name: language?.language_name ?? "",
    },
  });

  const { mutate: createLanguage, isPending: isCreating } = useCreateLanguage();
  const { mutate: updateLanguage, isPending: isUpdating } = useUpdateLanguage();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: LanguageFormValues) => {
    if (language) {
      updateLanguage(
        { id: language.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Language updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createLanguage(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Language created");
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
          <FieldLabel htmlFor="language_name">Name</FieldLabel>
          <Input
            id="language_name"
            aria-invalid={!!errors.language_name}
            {...register("language_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.language_name && <FieldError>{errors.language_name.message}</FieldError>}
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

export default LanguageForm;
