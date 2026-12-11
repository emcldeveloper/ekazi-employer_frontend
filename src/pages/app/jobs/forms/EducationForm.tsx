import { useEffect, useState } from "react";
import {
  SearchSelect,
  SearchCreatableSelect,
} from "@/components/search-select";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import type { OptionType } from "@/@types/jobs";
import type { Course, EducationLevel, Major } from "@/@types/universals";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import {
  useAddEducation,
  useEditEducation,
} from "@/hooks/jobs/useAddEducation";
import { useCourses, useEducationLevels, useMajors } from "@/hooks/universals";
import type { JobEducationForm } from "@/@types/job-forms";
import type { Education } from "@/@types/job";

interface EducationFormProps {
  jobId: number;
  education?: Education;
  onSuccess?: () => void;
  onBack?: () => void;
  onLoadingChange?: (loading: boolean) => void;
}

const EducationForm = ({
  jobId,
  education,
  onSuccess: closeModal,
  onLoadingChange,
}: EducationFormProps) => {
  const [courseSearch, setCourseSearch] = useState("");
  const [majorSearch, setMajorSearch] = useState("");
  // Courses and majors are paginated/searched, so the saved value may not be
  // in the currently loaded options. Keep the selected option itself.
  const [selectedCourse, setSelectedCourse] = useState<OptionType | null>(
    education?.course
      ? { value: education.course.id, label: education.course.name }
      : null,
  );
  const [selectedMajor, setSelectedMajor] = useState<OptionType | null>(
    education?.major
      ? { value: education.major.id, label: education.major.name }
      : null,
  );

  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<JobEducationForm>();

  const { mutate: createJobEducation, isPending: isCreating } =
    useAddEducation();
  const { mutate: editJobEducation, isPending: isUpdating } =
    useEditEducation();

  const isPending = isCreating || isUpdating;

  useEffect(() => {
    onLoadingChange?.(isPending);
  }, [isPending, onLoadingChange]);

  // Fetch education levels
  const { data: levels } = useEducationLevels();
  const levelOptions: OptionType[] =
    levels?.data?.map((level: EducationLevel) => ({
      value: level.id,
      label: level.education_level,
    })) ?? [];

  // fetch courses
  const { data: courses } = useCourses({ search: courseSearch });
  const courseOptions: OptionType[] =
    courses?.data?.map((course: Course) => ({
      value: course.id,
      label: course.name,
    })) ?? [];

  // fetch majors
  const { data: majors } = useMajors({ search: majorSearch });
  const majorOptions: OptionType[] =
    majors?.data?.map((major: Major) => ({
      value: major.id,
      label: major.name,
    })) ?? [];

  // Filling Update Values
  useEffect(() => {
    if (education) {
      reset({
        education_level_id: education?.education_level?.id,
        programme_category_id: education?.course?.id,
        major_id: education?.major?.id,
      });
    }
  }, [education, reset]);

  const onSubmit = (data: JobEducationForm) => {
    const payload = {
      ...data,
      job_id: jobId,
      course_id: data.programme_category_id,
    };

    if (education) {
      editJobEducation(
        {
          id: education.id,
          payload,
        },
        {
          onSuccess: (res) => {
            toast.success(res.message);
            closeModal?.();
          },
          onError: () => {
            toast.error("Failed to edit job education");
          },
        },
      );
    } else {
      createJobEducation(payload, {
        onSuccess: (res) => {
          toast.success(res.message);
          reset();
          setSelectedCourse(null);
          setSelectedMajor(null);
          closeModal?.();
        },
        onError: () => {
          toast.error("Failed to create job education");
        },
      });
    }
  };

  return (
    <form id="education-form" onSubmit={handleSubmit(onSubmit)}>
      <FieldGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel htmlFor="education_level_id">Education Level</FieldLabel>
          <Controller
            name="education_level_id"
            control={control}
            rules={{
              required: "Education level is required",
            }}
            render={({ field }) => (
              <SearchSelect
                {...field}
                isClearable
                options={levelOptions}
                value={levelOptions.find(
                  (option: OptionType) => option.value === field.value,
                )}
                onChange={(option) => field.onChange(option?.value ?? null)}
              />
            )}
          />
          {errors.education_level_id && (
            <FieldError>{errors.education_level_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="programme_category_id">
            Course/Programme
          </FieldLabel>
          <Controller
            name="programme_category_id"
            control={control}
            rules={{
              required: "Course/Programme is required",
            }}
            render={({ field }) => (
              <SearchCreatableSelect
                options={courseOptions}
                value={selectedCourse}
                onChange={(option) => {
                  setSelectedCourse(option ?? null);
                  field.onChange(option?.value ?? null);
                }}
                onInputChange={setCourseSearch}
                isClearable
              />
            )}
          />

          {errors.programme_category_id && (
            <FieldError>{errors.programme_category_id.message}</FieldError>
          )}
        </Field>

        <Field>
          <FieldLabel htmlFor="major_id">Major / Specialized In</FieldLabel>
          <Controller
            name="major_id"
            control={control}
            rules={{
              required: "Major is required",
            }}
            render={({ field }) => (
              <SearchCreatableSelect
                options={majorOptions}
                value={selectedMajor}
                onChange={(option) => {
                  setSelectedMajor(option ?? null);
                  field.onChange(option?.value ?? null);
                }}
                onInputChange={setMajorSearch}
                isClearable
              />
            )}
          />

          {errors.major_id && (
            <FieldError>{errors.major_id.message}</FieldError>
          )}
        </Field>
      </FieldGroup>

      {/* <Button type="submit" disabled={isCreating || isUpdating} className="mt-4">
        {isCreating || isUpdating ? "Saving..." : "Save"}
      </Button> */}
    </form>
  );
};

export default EducationForm;
