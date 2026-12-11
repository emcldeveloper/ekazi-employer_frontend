import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { MetaKeywordData } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateMetaKeyword, useUpdateMetaKeyword } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type MetaKeywordFormValues = {
  name: string;
  entity_type: string;
};

interface MetaKeywordFormProps {
  metaKeyword?: MetaKeywordData;
  onSuccess?: () => void;
}

const MetaKeywordForm = ({ metaKeyword, onSuccess }: MetaKeywordFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<MetaKeywordFormValues>({
    defaultValues: {
      name: metaKeyword?.name ?? "",
      entity_type: metaKeyword?.entity_type ?? "",
    },
  });

  const { mutate: createMetaKeyword, isPending: isCreating } =
    useCreateMetaKeyword();
  const { mutate: updateMetaKeyword, isPending: isUpdating } =
    useUpdateMetaKeyword();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: MetaKeywordFormValues) => {
    if (metaKeyword) {
      updateMetaKeyword(
        { id: metaKeyword.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Meta Keyword updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createMetaKeyword(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Meta Keyword created");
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
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input
            id="name"
            aria-invalid={!!errors.name}
            {...register("name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.name && <FieldError>{errors.name.message}</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor="entity_type">Entity type</FieldLabel>
          <Input
            id="entity_type"
            aria-invalid={!!errors.entity_type}
            {...register("entity_type", {
              required: "Entity type is required",
              validate: (value) => !!value.trim() || "Entity type is required",
            })}
          />
          {errors.entity_type && <FieldError>{errors.entity_type.message}</FieldError>}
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

export default MetaKeywordForm;
