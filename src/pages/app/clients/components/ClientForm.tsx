import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { SearchSelect } from "@/components/search-select";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

import { useClient, useCreateClient, useUpdateClient } from "@/hooks/clients";
import {
  useCompanySizes,
  useCompanyTypes,
  useCountries,
  useIndustries,
  useRegions,
} from "@/hooks/universals";
import type {
  CreateClientPayload,
  RecruiterClient,
  UpdateClientPayload,
} from "@/@types/clients";
import type { OptionType } from "@/@types/jobs";
import type {
  CompanySize,
  CompanyType,
  Country,
  Industry,
  Region,
} from "@/@types/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

interface ClientFormProps {
  /** When set, the form loads this client and saves with PUT. */
  clientId?: number;
  onSuccess?: () => void;
  onLoadingChange?: (loading: boolean) => void;
}

const defaultValues: CreateClientPayload = {
  email: "",
  first_name: "",
  middle_name: "",
  last_name: "",
  phone: "",
  name: "",
  tin: "",
  business: "",
  founded_year: "",
  description: "",
  sub_location: "",
  location_notes: "",
  website: "",
  fax: "",
  extra_communication: "",
  additional_info: "",
};

// Drop empty optional values so the backend validators (e.g. @IsDateString)
// don't reject blank strings or nulls from cleared selects.
const cleanPayload = (data: CreateClientPayload): CreateClientPayload =>
  Object.fromEntries(
    Object.entries(data).filter(
      ([, value]) => value !== "" && value !== null && value !== undefined,
    ),
  ) as CreateClientPayload;

// On update, send cleared optional fields as null so the backend clears them.
const toUpdatePayload = (data: CreateClientPayload): UpdateClientPayload =>
  Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      value === "" || value === undefined ? null : value,
    ]),
  ) as UpdateClientPayload;

const toFormValues = (client: RecruiterClient): CreateClientPayload => ({
  ...defaultValues,
  email: client.email ?? "",
  first_name: client.first_name ?? "",
  middle_name: client.middle_name ?? "",
  last_name: client.last_name ?? "",
  phone: client.phone ?? "",
  name: client.name ?? client.client_name ?? "",
  tin: client.tin ?? "",
  business: client.business ?? "",
  founded_year: client.founded_year ? client.founded_year.split("T")[0] : "",
  description:
    (typeof client.description === "string"
      ? client.description
      : client.description?.text) ?? "",
  industry_id: client.industry_id ?? client.industry?.id,
  company_size_id: client.company_size_id ?? client.company_size?.id,
  type_id: client.type_id ?? client.company_type?.id,
  country_id: client.country_id ?? client.country?.id,
  region_id:
    client.region_id ?? client.region?.id ?? client.address?.region_id,
  sub_location: client.sub_location ?? client.address?.sub_location ?? "",
  location_notes:
    client.location_notes ?? client.address?.location_notes ?? "",
  website: client.website ?? client.address?.website ?? "",
  extra_communication:
    client.extra_communication ?? client.address?.extra_communication ?? "",
  fax: client.fax ?? "",
  additional_info: client.additional_info ?? "",
});

const ClientForm = ({
  clientId,
  onSuccess: closeModal,
  onLoadingChange,
}: ClientFormProps) => {
  const isEditing = !!clientId;
  const [industrySearch, setIndustrySearch] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    formState: { errors },
  } = useForm<CreateClientPayload>({ defaultValues });

  const { data: client, isLoading: isLoadingClient } = useClient(
    clientId ?? 0,
  );

  const { mutate: createClient, isPending: isCreating } = useCreateClient();
  const { mutate: updateClient, isPending: isUpdating } = useUpdateClient();
  const isPending = isCreating || isUpdating;

  useEffect(() => {
    onLoadingChange?.(isPending);
  }, [isPending, onLoadingChange]);

  // Pre-fill when editing
  useEffect(() => {
    if (client) {
      reset(toFormValues(client));
    }
  }, [client, reset]);

  // Lookups
  const { data: industries } = useIndustries(industrySearch);
  const industryOptions: OptionType[] =
    industries?.data?.map((industry: Industry) => ({
      value: industry.id,
      label: industry.name,
    })) ?? [];

  const { data: companySizes } = useCompanySizes();
  const sizeOptions: OptionType[] =
    companySizes?.map((size: CompanySize) => ({
      value: size.id,
      label: size.name,
    })) ?? [];

  const { data: companyTypes } = useCompanyTypes();
  const typeOptions: OptionType[] =
    companyTypes?.map((type: CompanyType) => ({
      value: type.id,
      label: type.type_name,
    })) ?? [];

  const { data: countries } = useCountries();
  const countryOptions: OptionType[] =
    countries?.data?.map((country: Country) => ({
      value: country.id,
      label: country.name,
    })) ?? [];

  const { data: regions } = useRegions();
  const selectedCountry = useWatch({ control, name: "country_id" });

  const regionOptions: OptionType[] =
    regions?.data
      ?.filter((region: Region) => region.country?.id === selectedCountry)
      .map((region: Region) => ({
        value: region.id,
        label: region.name,
      })) ?? [];

  const onSubmit = (data: CreateClientPayload) => {
    if (clientId) {
      updateClient(
        { id: clientId, payload: toUpdatePayload(data) },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Client updated successfully");
            closeModal?.();
          },
          onError: (error) => {
            toast.error(getErrorMessage(error));
          },
        },
      );
      return;
    }

    // Every client created here is an employer
    createClient({ ...cleanPayload(data), client_type: "employer" }, {
      onSuccess: (res) => {
        toast.success(res?.message || "Client created successfully");
        reset(defaultValues);
        closeModal?.();
      },
      onError: (error) => {
        toast.error(getErrorMessage(error));
      },
    });
  };

  const renderSelect = (
    name:
      | "industry_id"
      | "company_size_id"
      | "type_id"
      | "country_id"
      | "region_id",
    options: OptionType[],
    extra?: { onInputChange?: (value: string) => void; disabled?: boolean },
  ) => (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <SearchSelect
          isClearable
          inputId={name}
          isDisabled={extra?.disabled}
          options={options}
          value={options.find((option) => option.value === field.value) ?? null}
          onChange={(option) => {
            field.onChange(option?.value ?? undefined);
            // A new country invalidates the selected region
            if (name === "country_id") {
              setValue("region_id", undefined);
            }
          }}
          onInputChange={extra?.onInputChange}
        />
      )}
    />
  );

  if (isEditing && isLoadingClient) {
    return (
      <div className="flex h-60 items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <form id="client-form" onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup>
        {/* Contact person */}
        <FieldSet>
          <FieldLegend>Contact Person</FieldLegend>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="first_name">First Name</FieldLabel>
                <Input
                  id="first_name"
                  placeholder="Enter first name"
                  {...register("first_name", {
                    required: "First name is required",
                  })}
                />
                {errors.first_name && (
                  <FieldError>{errors.first_name.message}</FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="middle_name">Middle Name</FieldLabel>
                <Input
                  id="middle_name"
                  placeholder="Enter middle name (optional)"
                  {...register("middle_name")}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="last_name">Last Name</FieldLabel>
                <Input
                  id="last_name"
                  placeholder="Enter last name"
                  {...register("last_name", {
                    required: "Last name is required",
                  })}
                />
                {errors.last_name && (
                  <FieldError>{errors.last_name.message}</FieldError>
                )}
              </Field>

              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="contact@company.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address",
                    },
                  })}
                />
                {errors.email && <FieldError>{errors.email.message}</FieldError>}
              </Field>

              <Field>
                <FieldLabel htmlFor="phone">Phone</FieldLabel>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+255 7XX XXX XXX"
                  {...register("phone", {
                    required: "Phone is required",
                  })}
                />
                {errors.phone && <FieldError>{errors.phone.message}</FieldError>}
              </Field>
            </div>
          </FieldGroup>
        </FieldSet>

        <FieldSeparator />

        {/* Company */}
        <FieldSet>
          <FieldLegend>Company</FieldLegend>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="name">Company Name</FieldLabel>
                <Input
                  id="name"
                  placeholder="Enter company name"
                  {...register("name", {
                    required: "Company name is required",
                  })}
                />
                {errors.name && <FieldError>{errors.name.message}</FieldError>}
              </Field>

              <Field>
                <FieldLabel htmlFor="industry_id">Industry</FieldLabel>
                {renderSelect("industry_id", industryOptions, {
                  onInputChange: setIndustrySearch,
                })}
              </Field>

              <Field>
                <FieldLabel htmlFor="type_id">Company Type</FieldLabel>
                {renderSelect("type_id", typeOptions)}
              </Field>

              <Field>
                <FieldLabel htmlFor="company_size_id">Company Size</FieldLabel>
                {renderSelect("company_size_id", sizeOptions)}
              </Field>

              <Field>
                <FieldLabel htmlFor="founded_year">Founded</FieldLabel>
                <Input
                  id="founded_year"
                  type="date"
                  {...register("founded_year")}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="business">Business Type</FieldLabel>
                <Input
                  id="business"
                  placeholder="Sales, Consultancy etc."
                  {...register("business")}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="tin">TIN Number</FieldLabel>
                <Input id="tin" {...register("tin")} />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="description">About Company</FieldLabel>
              <Textarea
                id="description"
                placeholder="Describe the company"
                {...register("description")}
              />
            </Field>
          </FieldGroup>
        </FieldSet>

        <FieldSeparator />

        {/* Address */}
        <FieldSet>
          <FieldLegend>Location</FieldLegend>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="country_id">Country</FieldLabel>
                {renderSelect("country_id", countryOptions)}
              </Field>

              <Field>
                <FieldLabel htmlFor="region_id">Region</FieldLabel>
                {renderSelect("region_id", regionOptions, {
                  disabled: !selectedCountry,
                })}
              </Field>

              <Field>
                <FieldLabel htmlFor="sub_location">Sub Location</FieldLabel>
                <Input id="sub_location" {...register("sub_location")} />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="location_notes">Location Notes</FieldLabel>
              <Textarea id="location_notes" {...register("location_notes")} />
            </Field>
          </FieldGroup>
        </FieldSet>

        <FieldSeparator />

        {/* Company contact */}
        <FieldSet>
          <FieldLegend>Company Contact</FieldLegend>
          <FieldGroup>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <FieldLabel htmlFor="website">Website</FieldLabel>
                <Input
                  id="website"
                  placeholder="https://company.com"
                  {...register("website")}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="fax">Phone 2 / Fax</FieldLabel>
                <Input id="fax" type="tel" {...register("fax")} />
              </Field>

              <Field>
                <FieldLabel htmlFor="extra_communication">
                  Extra Communication
                </FieldLabel>
                <Input
                  id="extra_communication"
                  {...register("extra_communication")}
                />
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="additional_info">
                Additional Information
              </FieldLabel>
              <Textarea id="additional_info" {...register("additional_info")} />
            </Field>
          </FieldGroup>
        </FieldSet>
      </FieldGroup>
    </form>
  );
};

export default ClientForm;
