import { useForm } from "react-hook-form";
import { toast } from "sonner";

import type { Course } from "@/@types/universals";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateCourse, useUpdateCourse } from "@/hooks/universals";
import { getErrorMessage } from "@/utils/axios-helpers";

type CourseFormValues = {
  course_name: string;
};

interface CourseFormProps {
  course?: Course;
  onSuccess?: () => void;
}

const CourseForm = ({ course, onSuccess }: CourseFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CourseFormValues>({
    defaultValues: {
      course_name: course?.name ?? "",
    },
  });

  const { mutate: createCourse, isPending: isCreating } = useCreateCourse();
  const { mutate: updateCourse, isPending: isUpdating } = useUpdateCourse();
  const isPending = isCreating || isUpdating;

  const onSubmit = (payload: CourseFormValues) => {
    if (course) {
      updateCourse(
        { id: course.id, payload },
        {
          onSuccess: (res) => {
            toast.success(res?.message || "Course updated");
            onSuccess?.();
          },
          onError: (err) => {
            toast.error(getErrorMessage(err));
          },
        },
      );
    } else {
      createCourse(payload, {
        onSuccess: (res) => {
          toast.success(res?.message || "Course created");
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
          <FieldLabel htmlFor="course_name">Name</FieldLabel>
          <Input
            id="course_name"
            aria-invalid={!!errors.course_name}
            {...register("course_name", {
              required: "Name is required",
              validate: (value) => !!value.trim() || "Name is required",
            })}
          />
          {errors.course_name && (
            <FieldError>{errors.course_name.message}</FieldError>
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

export default CourseForm;
