import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Country, Region } from "@/@types/universals";
import { SearchSelect } from "@/components/search-select";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCountries, useCreateRegion, useUpdateRegion } from "@/hooks/universals";
import { useDebounce } from "@/hooks/useDebounce";
import { getErrorMessage } from "@/utils/axios-helpers";

type RegionFormValues = {
  region_name: string;
  country_id: number;
};

type CountryOption = {
  value: number;
  label: string;
};

interface RegionFormProps {
  region?: Region;
  onSuccess?: () => void;
}

const RegionForm = ({ region, onSuccess }: RegionFormProps) => {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegionFormValues>({
    defaultValues: {
      region_name: region?.name ?? "",
      country_id: region?.country?.id,
    },
  });

  const { mutate: createRegion, isPending: isCreating } = useCreateRegion();
  const { mutate: updateRegion, isPending: isUpdating } = useUpdateRegion();
  const isPending = isCreating || isUpdating;

  const [countrySearch, setCountrySearch] = useState("");
  const [selectedCountry, setSelectedCountry] = useState<CountryOption | null>(
    region?.country
      ? { value: region.country.id, label: region.country.name }
      : null,
  );

  const debouncedCountrySearch = useDebounce(countrySearch, 500);
  const { data: countriesData, isFetching } = useCountries({
    search: debouncedCountrySearch,
  });

  const countryOptions: CountryOption[] =
    countriesData?.data?.map((country: Country) => ({
      value: country.id,
      label: country.name,
    })) ?? [];

  const onSubmit = (payload: RegionFormValues) => {
    if (region) {
      updateRegion(
        { id: region.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Region updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createRegion(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Region created");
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
          <FieldLabel htmlFor="region_name">Name</FieldLabel>
          <Input
            id="region_name"
            aria-invalid={!!errors.region_name}
            {...register("region_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.region_name && <FieldError>{errors.region_name.message}</FieldError>}
        </Field>
        <Field>
          <FieldLabel htmlFor="country_id">Country</FieldLabel>
          <Controller
            name="country_id"
            control={control}
            rules={{ required: "Country is required" }}
            render={({ field }) => (
              <SearchSelect
                inputId="country_id"
                aria-invalid={!!errors.country_id}
                options={countryOptions}
                isLoading={isFetching}
                filterOption={null}
                value={selectedCountry}
                onInputChange={(value) => setCountrySearch(value)}
                onChange={(option) => {
                  setSelectedCountry(option);
                  field.onChange(option?.value);
                }}
                onBlur={field.onBlur}
              />
            )}
          />
          {errors.country_id && (
            <FieldError>{errors.country_id.message}</FieldError>
          )}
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

export default RegionForm;
