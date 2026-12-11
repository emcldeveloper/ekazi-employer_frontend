import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Country, CountryPayload } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateCountry, useUpdateCountry } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type CountryFormValues = {
  name: string;
  citizenship: string;
  country_code: string;
  alpha_code: string;
  currency: string;
};

interface CountryFormProps {
  country?: Country;
  onSuccess?: () => void;
}

const optional = (value: string) => value.trim() || undefined;

const toPayload = (values: CountryFormValues): CountryPayload => ({
  name: values.name.trim(),
  citizenship: optional(values.citizenship),
  country_code: optional(values.country_code),
  alpha_code: optional(values.alpha_code),
  currency: optional(values.currency),
});

const CountryForm = ({ country, onSuccess }: CountryFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CountryFormValues>({
    defaultValues: {
      name: country?.name ?? "",
      citizenship: country?.citizenship ?? "",
      country_code: country?.country_code ?? "",
      alpha_code: country?.alpha_code ?? "",
      currency: country?.currency ?? "",
    },
  });

  const { mutate: createCountry, isPending: isCreating } = useCreateCountry();
  const { mutate: updateCountry, isPending: isUpdating } = useUpdateCountry();
  const isPending = isCreating || isUpdating;

  const onSubmit = (values: CountryFormValues) => {
    const payload = toPayload(values);

    if (country) {
      updateCountry(
        { id: country.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Country updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createCountry(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Country created");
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
              maxLength: {
                value: 255,
                message: "Name must be at most 255 characters",
              },
            })}
          />
          {errors.name && <FieldError>{errors.name.message}</FieldError>}
        </Field>

        <Field>
          <FieldLabel htmlFor="citizenship">Citizenship</FieldLabel>
          <Input
            id="citizenship"
            placeholder="e.g. Tanzanian"
            {...register("citizenship")}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-3">
          <Field>
            <FieldLabel htmlFor="country_code">Country code</FieldLabel>
            <Input
              id="country_code"
              placeholder="e.g. +255"
              {...register("country_code")}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="alpha_code">Alpha code</FieldLabel>
            <Input
              id="alpha_code"
              placeholder="e.g. TZ"
              {...register("alpha_code")}
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="currency">Currency</FieldLabel>
            <Input
              id="currency"
              placeholder="e.g. TZS"
              {...register("currency")}
            />
          </Field>
        </div>
      </FieldGroup>

      <div className="mt-4 flex justify-end">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save"}
        </Button>
      </div>
    </form>
  );
};

export default CountryForm;
