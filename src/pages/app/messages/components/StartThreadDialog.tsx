import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { MessageCircle, Plus } from "lucide-react";
import { toast } from "sonner";

import type {
  CorrespondenceThread,
  CreateThreadPayload,
} from "@/@types/correspondences";
import type { Jobseeker } from "@/@types/jobseekers";
import { SearchSelect } from "@/components/search-select";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useCreateThread } from "@/hooks/correspondences";
import { useJobseekers } from "@/hooks/jobseekers";
import { useDebounce } from "@/hooks/useDebounce";
import { getErrorMessage } from "@/utils/axios-helpers";

import { toItem } from "../utils";

type StartThreadForm = {
  subject: string;
  user_id: number | null;
};

type JobseekerOption = {
  value: number;
  label: string;
};

type StartThreadDialogProps = {
  /** Set when the conversation is started from a specific job/application. */
  jobId?: number;
  /** Called with the new thread id once it has been created. */
  onCreated?: (threadId: number) => void;
  /**
   * Fixed recipient, e.g. when starting from a jobseeker's profile.
   * Hides the jobseeker picker and messages this account directly.
   */
  recipient?: {
    userId: number;
    name: string;
  };
};

const getJobseekerName = (jobseeker: Jobseeker) =>
  [jobseeker.first_name, jobseeker.middle_name, jobseeker.last_name]
    .filter(Boolean)
    .join(" ")
    .trim() || `Jobseeker #${jobseeker.id}`;

const StartThreadDialog = ({
  jobId,
  onCreated,
  recipient,
}: StartThreadDialogProps) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const {
    handleSubmit,
    control,
    register,
    reset,
    formState: { errors },
  } = useForm<StartThreadForm>({
    defaultValues: { subject: "", user_id: recipient?.userId ?? null },
  });

  const { data: jobseekersData, isLoading: isLoadingJobseekers } =
    useJobseekers(
      { search: debouncedSearch },
      // No picker when the recipient is fixed, so skip the lookup.
      { enabled: open && !recipient },
    );

  const jobseekerOptions: JobseekerOption[] = (
    (jobseekersData?.data ?? []) as Jobseeker[]
  ).map((jobseeker) => ({
    value: jobseeker.user_id ?? jobseeker.id,
    label: [getJobseekerName(jobseeker), jobseeker.applicant_position]
      .filter(Boolean)
      .join(" · "),
  }));

  const { mutate: createThread, isPending } = useCreateThread();

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      reset();
      setSearch("");
    }
  };

  const onSubmit = (data: StartThreadForm) => {
    if (!data.user_id) return;

    const payload: CreateThreadPayload = {
      subject: data.subject.trim(),
      ...(jobId ? { job_id: jobId } : {}),
      participants: [{ user_id: data.user_id, participant_type: "applicant" }],
    };

    createThread(payload, {
      onSuccess: (res) => {
        toast.success(res?.message || "Conversation started");
        handleOpenChange(false);

        const threadId = toItem<CorrespondenceThread>(res)?.id;
        if (threadId) onCreated?.(threadId);
      },
      onError: (error) => {
        toast.error(getErrorMessage(error));
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {recipient ? (
          <Button variant="outline">
            <MessageCircle data-icon="inline-start" />
            Message
          </Button>
        ) : (
          <Button>
            <Plus data-icon="inline-start" />
            Start conversation
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <DialogHeader>
            <DialogTitle>Start a conversation</DialogTitle>
            <DialogDescription>
              {recipient
                ? `Start a conversation with ${recipient.name}.`
                : "Pick a jobseeker and give the conversation a subject."}
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            {recipient ? (
              <Field>
                <FieldLabel htmlFor="recipient">Jobseeker</FieldLabel>
                <Input
                  id="recipient"
                  value={recipient.name}
                  readOnly
                  disabled
                />
              </Field>
            ) : (
              <Field data-invalid={!!errors.user_id}>
                <FieldLabel htmlFor="user_id">Jobseeker</FieldLabel>
                <Controller
                  name="user_id"
                  control={control}
                  rules={{ required: "Select a jobseeker" }}
                  render={({ field }) => (
                    <SearchSelect<JobseekerOption>
                      inputId="user_id"
                      isClearable
                      placeholder="Search jobseekers..."
                      options={jobseekerOptions}
                      isLoading={isLoadingJobseekers}
                      filterOption={null}
                      value={
                        jobseekerOptions.find(
                          (option) => option.value === field.value,
                        ) ?? null
                      }
                      onChange={(option) =>
                        field.onChange(option?.value ?? null)
                      }
                      onInputChange={(value, meta) => {
                        if (meta.action === "input-change") setSearch(value);
                      }}
                      onBlur={field.onBlur}
                      aria-invalid={!!errors.user_id}
                      noOptionsMessage={() => "No jobseekers found"}
                    />
                  )}
                />
                {errors.user_id && (
                  <FieldError>{errors.user_id.message}</FieldError>
                )}
              </Field>
            )}

            <Field data-invalid={!!errors.subject}>
              <FieldLabel htmlFor="subject">Subject</FieldLabel>
              <Input
                id="subject"
                placeholder="e.g. Interview invitation"
                aria-invalid={!!errors.subject}
                {...register("subject", {
                  validate: (value) =>
                    value.trim().length > 0 || "Subject is required",
                })}
              />
              {errors.subject && (
                <FieldError>{errors.subject.message}</FieldError>
              )}
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Starting..." : "Start conversation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default StartThreadDialog;
