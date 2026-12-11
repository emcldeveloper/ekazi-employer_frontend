import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
  SearchSelect,
  SearchCreatableSelect,
} from "@/components/search-select";
import { toast } from "sonner";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import type { OptionType } from "@/@types/jobs";
import type {
  Country,
  Industry,
  JobType,
  Position,
  PositionLevel,
  Region,
  SalaryRange,
} from "@/@types/universals";
import { useCreateJob, useEditJob } from "@/hooks/jobs";
import {
  useCountries,
  useIndustries,
  useJobTypes,
  useRegions,
  useSalaryRanges,
} from "@/hooks/universals";
import { usePositionLevels } from "@/hooks/universals/usePositionLevels";
import { usePositions } from "@/hooks/universals/usePositions";
import type { Job } from "@/@types/job";
import type { JobCreateForm } from "@/@types/job-forms";
import { useProfile } from "@/hooks/profile";

interface BasicInfoFormProps {
  job?: Job;
  /** Set when a recruiter creates the job on behalf of one of their clients. */
  clientId?: number | null;
  onSuccess?: (id: number) => void;
  onLoadingChange?: (loading: boolean) => void;
}

const RequiredMark = () => (
  <span aria-hidden="true" className="text-destructive">
    *
  </span>
);

const BasicInfoForm = ({
  job,
  clientId,
  onSuccess: closeModal,
  onLoadingChange,
}: BasicInfoFormProps) => {
  const jobId = job?.id;

  const { data: profile } = useProfile();
  const profileId: number | undefined = profile?.data?.id;

  // Owner of a new job: the client when creating for one, otherwise the
  // logged-in company. Existing jobs keep their owner (see onSubmit).
  const newJobClientId = clientId ?? profileId;

  const [positionSearch, setPositionSearch] = useState("");
  const [industrySearch, setIndustrySearch] = useState("");
  // Positions are paginated/searched, so the selected one may not be in the
  // fetched options. Keep it around so the select can still display it.
  const [selectedPosition, setSelectedPosition] = useState<OptionType | null>(
    null,
  );
  // Same for category and industry, which share the searched industries list.
  const [selectedCategory, setSelectedCategory] = useState<OptionType | null>(
    null,
  );
  const [selectedIndustry, setSelectedIndustry] = useState<OptionType | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<JobCreateForm>();

  // Creating Job
  const { mutate: createJob, isPending: isCreating } = useCreateJob();

  // Editing Job
  const { mutate: updateJob, isPending: isUpdating } = useEditJob();

  const isPending = isCreating || isUpdating;

  useEffect(() => {
    onLoadingChange?.(isPending);
  }, [isPending, onLoadingChange]);

  // fetch job types
  const { data: jobTypes } = useJobTypes();
  const jobTypeOptions =
    jobTypes?.data.map((type: JobType) => ({
      value: type.id,
      label: type.type_name,
    })) ?? [];

  // fetch positions
  const { data: positions } = usePositions({ search: positionSearch });
  const positionOptions: OptionType[] =
    positions?.data.map((position: Position) => ({
      value: position.id,
      label: position.name,
    })) ?? [];

  // fetch position levels
  const { data: positionLevels } = usePositionLevels();
  const positionLevelOptions =
    positionLevels?.map((level: PositionLevel) => ({
      value: level.id,
      label: level.name,
    })) ?? [];

  // fetch industries
  const { data: industries } = useIndustries({ search: industrySearch });
  const industryOptions =
    industries?.data.map((industry: Industry) => ({
      value: industry.id,
      label: industry.name,
    })) ?? [];

  // fetch salary ranges
  const { data: salaryRanges } = useSalaryRanges();
  const salaryOptions =
    salaryRanges?.data.map((range: SalaryRange) => ({
      value: range.id,
      label: Number(range.low).toLocaleString(),
    })) ?? [];

  // fetch countries
  const { data: countries } = useCountries();
  const countryOptions =
    countries?.data.map((country: Country) => ({
      value: country.id,
      label: country.name,
    })) ?? [];

  // fetch regions
  const { data: regions } = useRegions();

  // PRE FILL DATA FOR EDITING
  useEffect(() => {
    if (job) {
      setSelectedPosition(
        job.position
          ? {
              value: job.position.id,
              label: job.position.name ?? job.position.position_name,
            }
          : null,
      );
      setSelectedCategory(
        job.category
          ? { value: job.category.id, label: job.category.name }
          : null,
      );
      setSelectedIndustry(
        job.industry
          ? { value: job.industry.id, label: job.industry.name }
          : null,
      );
      reset({
        position_id: job?.position?.id,
        type_id: job?.job_type?.id,
        dead_line: job?.dead_line,
        quantity: job?.quantity,
        country_id: job?.country?.id,
        category_id: job?.category?.id,
        position_level_id: job?.position_level?.id,
        region_id: job?.region?.id,
        industry_id: job?.industry?.id,
        from_salary: job?.salaries?.[0]?.from_salary?.id,
        to_salary: job?.salaries?.[0]?.to_salary?.id,
        sub_location: job?.addresses?.[0]?.sub_location,
      });
    }
  }, [job, reset]);

  const selectedCountry = watch("country_id");
  const selectedRegion = watch("region_id");

  useEffect(() => {
    if (!job) {
      setValue("region_id", null);
    }
  }, [selectedCountry, setValue, job]);

  const filteredRegions =
    regions?.data
      ?.filter((region: Region) => region.country?.id === selectedCountry)
      .map((region: Region) => ({
        value: region.id,
        label: region.name,
      })) ?? [];

  const onSubmit = async (data: JobCreateForm) => {
    if (jobId) {
      // Never send client_id on update: re-saving this step must not move a
      // client's job to the recruiter (or the other way round).
      await updateJob(
        {
          id: jobId,
          payload: data,
        },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Job updated succesfully");
            reset();
            closeModal?.(jobId);
          },
        },
      );
    } else {
      if (!newJobClientId) {
        toast.error("Your profile is still loading. Please try again.");
        return;
      }

      createJob({ ...data, client_id: newJobClientId }, {
        onSuccess: (res) => {
          const jobId = res.data.id;
          toast.success(res?.message || "Job created succesfully");

          closeModal?.(jobId);

          reset();
        },
      });
    }
  };

  return (
    <form id="basic-info-form" onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Job title */}
        <Field>
          <FieldLabel htmlFor="title">
            Job Title <RequiredMark />
          </FieldLabel>
          <Controller
            name="position_id"
            rules={{ required: "Title is required" }}
            control={control}
            render={({ field }) => (
              <SearchCreatableSelect
                options={positionOptions}
                value={
                  positionOptions.find(
                    (option: OptionType) => option.value === field.value,
                  ) ??
                  (selectedPosition?.value === field.value
                    ? selectedPosition
                    : null)
                }
                onChange={(option) => {
                  setSelectedPosition(option ?? null);
                  field.onChange(option?.value ?? null);
                }}
                onInputChange={setPositionSearch}
                isClearable
              />
            )}
          />
          {errors.position_id && (
            <FieldError className="">{errors.position_id.message}</FieldError>
          )}
        </Field>

        {/* Job Type */}
        <Field>
          <FieldLabel htmlFor="type_id">
            Job Type <RequiredMark />
          </FieldLabel>
          <Controller
            name="type_id"
            control={control}
            rules={{
              required: "Job type is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={jobTypeOptions}
                value={jobTypeOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.type_id && <FieldError>{errors.type_id.message}</FieldError>}
        </Field>

        {/* Number of positions */}
        <Field>
          <FieldLabel htmlFor="quantity">
            Number of Positions <RequiredMark />
          </FieldLabel>
          <Input
            id="quantity"
            type="number"
            min={1}
            placeholder="1"
            {...register("quantity", {
              required: "Number of positions is required",
              valueAsNumber: true,
              min: {
                value: 1,
                message: "Number of positions must be greater than 0",
              },
            })}
          />
          {errors.quantity && (
            <FieldError>{errors.quantity.message}</FieldError>
          )}
        </Field>

        {/* Position levels */}
        <Field>
          <FieldLabel htmlFor="position_level_id">
            Position Level <RequiredMark />
          </FieldLabel>
          <Controller
            name="position_level_id"
            control={control}
            rules={{
              required: "Position level is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={positionLevelOptions}
                value={positionLevelOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.position_level_id && (
            <FieldError>{errors.position_level_id.message}</FieldError>
          )}
        </Field>

        {/* Job Category */}
        <Field>
          <FieldLabel htmlFor="category_id">
            Category <RequiredMark />
          </FieldLabel>
          <Controller
            name="category_id"
            control={control}
            rules={{
              required: "Category is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={industryOptions}
                value={
                  industryOptions.find(
                    (option: OptionType) => option.value === field.value,
                  ) ??
                  (selectedCategory?.value === field.value
                    ? selectedCategory
                    : null)
                }
                onChange={(option) => {
                  setSelectedCategory(option ?? null);
                  field.onChange(option?.value ?? null);
                }}
                onInputChange={setIndustrySearch}
              />
            )}
          />
          {errors.category_id && (
            <FieldError>{errors.category_id.message}</FieldError>
          )}
        </Field>

        {/* Industries */}
        <Field>
          <FieldLabel htmlFor="industry_id">
            Industry <RequiredMark />
          </FieldLabel>
          <Controller
            name="industry_id"
            control={control}
            rules={{
              required: "Industry is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={industryOptions}
                value={
                  industryOptions.find(
                    (option: OptionType) => option.value === field.value,
                  ) ??
                  (selectedIndustry?.value === field.value
                    ? selectedIndustry
                    : null)
                }
                onChange={(option) => {
                  setSelectedIndustry(option ?? null);
                  field.onChange(option?.value ?? null);
                }}
                onInputChange={setIndustrySearch}
              />
            )}
          />
          {errors.industry_id && (
            <FieldError>{errors.industry_id.message}</FieldError>
          )}
        </Field>

        {/* Location */}
        <Field>
          <FieldLabel>
            Country <RequiredMark />
          </FieldLabel>
          <Controller
            name="country_id"
            control={control}
            rules={{
              required: "Country is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={countryOptions}
                value={countryOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.country_id && (
            <FieldError>{errors.country_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>
            Region <RequiredMark />
          </FieldLabel>
          <Controller
            name="region_id"
            control={control}
            rules={{
              required: "Region is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={filteredRegions}
                value={filteredRegions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
                isDisabled={!selectedCountry}
              />
            )}
          />
          {errors.region_id && (
            <FieldError>{errors.region_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel>
            Sub Location <RequiredMark />
          </FieldLabel>
          <Input
            disabled={!selectedRegion}
            {...register("sub_location", {
              required: "Sub location is required",
            })}
          />
          {errors.sub_location && (
            <FieldError>{errors.sub_location.message}</FieldError>
          )}
        </Field>

        {/* Deadline */}
        <Field>
          <FieldLabel htmlFor="dead_line">
            Deadline <RequiredMark />
          </FieldLabel>
          <Input
            id="dead_line"
            type="date"
            {...register("dead_line", {
              required: "Deadline is required",
            })}
          />
          {errors.dead_line && (
            <FieldError>{errors.dead_line.message}</FieldError>
          )}
        </Field>

        {/* Salary range (optional) */}
        <Field>
          <FieldLabel htmlFor="from_salary_id">Minimum Salary</FieldLabel>
          <Controller
            name="from_salary"
            control={control}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={salaryOptions}
                value={
                  salaryOptions.find(
                    (option: OptionType) => option.value === field.value,
                  ) ?? null
                }
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="to_salary_id">Maximum Salary</FieldLabel>
          <Controller
            name="to_salary"
            control={control}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={salaryOptions}
                value={
                  salaryOptions.find(
                    (option: OptionType) => option.value === field.value,
                  ) ?? null
                }
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
        </Field>

        {/* <Button type="submit" disabled={isCreating || isUpdating}>
          {isCreating || isUpdating ? "Saving..." : jobId ? "Update" : "Create"}
        </Button> */}
      </FieldGroup>
    </form>
  );
};

export default BasicInfoForm;
