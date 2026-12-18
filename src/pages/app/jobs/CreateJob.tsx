import {
  Link,
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, Loader } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import { useJob } from "@/hooks/jobs";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { PERMISSIONS, ROLES } from "@/constants/role-permissions";
import { useProfile } from "@/hooks/profile";
import type { Job } from "@/@types/job";
import BasicInfoForm from "./forms/BasicInfoForm";
import MetaForm from "./forms/MetaForm";
import ReportingForm from "./forms/ReportingForm";
import EducationForm from "./forms/EducationForm";
import LanguageForm from "./forms/LanguageForm";
import RequirementsForm from "./forms/RequirementsForm";
import MainDutiesForm from "./forms/MainDutiesForm";
import OtherRequirementsForm from "./forms/OtherRequirementsForm";

// Single source of truth for the wizard: order, URL ids, titles, form ids
// and whether a step may be skipped.
const STEPS = [
  {
    id: "basic",
    title: "Basic Information",
    formId: "basic-info-form",
    optional: false,
  },
  {
    id: "meta",
    title: "Metadata Details",
    formId: "meta-form",
    optional: false,
  },
  {
    id: "reporting",
    title: "Reporting Structure",
    formId: "reporting-form",
    optional: true,
  },
  {
    id: "education",
    title: "Education Details",
    formId: "education-form",
    optional: true,
  },
  {
    id: "language",
    title: "Language Details",
    formId: "language-form",
    optional: true,
  },
  {
    id: "requirements",
    title: "Requirements",
    formId: "requirements-form",
    optional: true,
  },
  {
    id: "main-duties",
    title: "Main Duties",
    formId: "main-duties-form",
    optional: false,
  },
  {
    id: "other-requirements",
    title: "Other Requirements",
    formId: "other-requirements-form",
    optional: true,
  },
] as const;

type CreateJobStep = (typeof STEPS)[number]["id"];

/**
 * Job creation wizard.
 *
 * - /app/jobs/create                    → step 1, creates the job
 * - /app/jobs/:id/setup?step=<step id>  → later steps for an existing job
 * - /app/clients/:clientId/jobs/create and
 *   /app/clients/:clientId/jobs/:id/setup → same wizard, for a recruiter's client
 *
 * Every step saves to the server, so the URL is enough to resume after a
 * refresh, and browser back/forward move between steps.
 */
const CreateJob = () => {
  const navigate = useNavigate();
  const { id, clientId: clientIdParam } = useParams();
  const [searchParams] = useSearchParams();
  const {
    hasPermission,
    hasRole,
    isLoading: isPermissionLoading,
  } = useRolePermissions();
  const { data: profile } = useProfile();
  const ownCompanyId: number | undefined = profile?.data?.id;

  const [isSubmitting, setIsSubmitting] = useState(false);

  const jobId = id ? Number(id) : null;
  const isNewJob = jobId === null;

  // Recruiters create jobs for a client under /app/clients/:clientId/jobs;
  // everyone else uses /app/jobs. Every link in the wizard stays on the
  // same path so the client context is never lost between steps.
  const clientId = clientIdParam ? Number(clientIdParam) : null;
  const basePath =
    clientId !== null ? `/app/clients/${clientId}/jobs` : "/app/jobs";

  const {
    data: jobData,
    isLoading: isJobLoading,
    isError: isJobError,
  } = useJob(jobId ?? 0);
  const job = jobData as Job | undefined;

  const requestedIndex = STEPS.findIndex(
    (item) => item.id === searchParams.get("step"),
  );
  // A new job always starts at step 1; an existing one defaults to step 1 too.
  const stepIndex = isNewJob || requestedIndex < 0 ? 0 : requestedIndex;

  const step = STEPS[stepIndex];
  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === STEPS.length - 1;
  const progress = ((stepIndex + 1) / STEPS.length) * 100;

  // Forms on an existing job must wait for it, so they edit instead of
  // creating duplicates.
  const waitingForJob = !isNewJob && (isJobLoading || !job);

  const stepUrl = (targetJobId: number, stepId: CreateJobStep) =>
    `${basePath}/${targetJobId}/setup?step=${stepId}`;

  const goToStep = (index: number) => {
    if (jobId !== null) {
      setIsSubmitting(false);
      navigate(stepUrl(jobId, STEPS[index].id));
    }
  };

  const backLink =
    jobId !== null
      ? { to: `${basePath}/${jobId}`, label: "Back to job" }
      : clientId !== null
        ? { to: `/app/clients/${clientId}`, label: "Back to client" }
        : { to: "/app/jobs", label: "Back to jobs" };

  // Finishing lands on job details for the route the wizard was opened from.
  const finish = (targetJobId: number) => {
    navigate(`${basePath}/${targetJobId}`);
  };

  const goNext = () => {
    if (jobId === null) {
      return;
    }

    if (isLastStep) {
      finish(jobId);
    } else {
      goToStep(stepIndex + 1);
    }
  };

  const goBack = () => {
    if (!isFirstStep) {
      goToStep(stepIndex - 1);
    }
  };

  const handleBasicSaved = (savedJobId: number) => {
    setIsSubmitting(false);
    const nextUrl = stepUrl(savedJobId, STEPS[1].id);

    // Replace /jobs/create so browser back can't reopen a blank step 1 and
    // create a second job.
    navigate(nextUrl, { replace: isNewJob });
  };

  if (isPermissionLoading) {
    return null;
  }

  // Creating a job for a recruiter's client has its own permission.
  const requiredPermission = !isNewJob
    ? PERMISSIONS.EDIT_JOB
    : clientId !== null
      ? PERMISSIONS.CREATE_CLIENT_JOB
      : PERMISSIONS.POST_JOB;

  if (!hasPermission(requiredPermission)) {
    return <Navigate to={clientId !== null ? basePath : "/app/jobs"} replace />;
  }

  // A recruiter's client job opened via /app/jobs/:id/setup moves to the
  // client path, so the wizard keeps the client context. Only recruiters can
  // open client routes, and we wait for the profile so we never guess.
  const jobOwnerId = job?.client_id ?? job?.client?.id;
  if (
    clientId === null &&
    jobId !== null &&
    hasRole(ROLES.RECRUITER) &&
    ownCompanyId !== undefined &&
    jobOwnerId !== undefined &&
    jobOwnerId !== ownCompanyId
  ) {
    return (
      <Navigate
        to={`/app/clients/${jobOwnerId}/jobs/${jobId}/setup?step=${step.id}`}
        replace
      />
    );
  }

  const renderStep = (stepId: CreateJobStep) => {
    if (stepId === "basic") {
      return (
        <BasicInfoForm
          job={job}
          clientId={clientId}
          onSuccess={handleBasicSaved}
          onLoadingChange={setIsSubmitting}
        />
      );
    }

    if (jobId === null) {
      return null;
    }

    switch (stepId) {
      case "meta":
        return (
          <MetaForm
            createdJobId={jobId}
            job={job}
            onSuccess={goNext}
            onLoadingChange={setIsSubmitting}
          />
        );
      case "reporting":
        return (
          <ReportingForm
            createdJobId={jobId}
            job={job}
            onSuccess={goNext}
            onLoadingChange={setIsSubmitting}
          />
        );
      case "education":
        return (
          <EducationForm
            jobId={jobId}
            education={job?.education?.[0]}
            onSuccess={goNext}
            onLoadingChange={setIsSubmitting}
          />
        );
      case "language":
        return (
          <LanguageForm
            jobId={jobId}
            language={job?.languages?.[0]}
            onSuccess={goNext}
            onLoadingChange={setIsSubmitting}
          />
        );
      case "requirements":
        return (
          <RequirementsForm
            createdJobId={jobId}
            job={job}
            onSuccess={goNext}
            onLoadingChange={setIsSubmitting}
          />
        );
      case "main-duties":
        return (
          <MainDutiesForm
            createdJobId={jobId}
            job={job}
            onSuccess={goNext}
            onLoadingChange={setIsSubmitting}
          />
        );
      case "other-requirements":
        return (
          <OtherRequirementsForm
            createdJobId={jobId}
            job={job}
            onSuccess={goNext}
            onLoadingChange={setIsSubmitting}
          />
        );
    }
  };

  let content;
  if (!isNewJob && isJobError) {
    content = (
      <p className="py-10 text-center text-muted-foreground">
        This job could not be loaded.
      </p>
    );
  } else if (waitingForJob) {
    content = (
      <div className="flex items-center justify-center py-10 text-muted-foreground">
        <Loader className="animate-spin" />
      </div>
    );
  } else {
    // key remounts the form per step so its state never leaks between steps
    content = <div key={step.id}>{renderStep(step.id)}</div>;
  }

  return (
    <div className="space-y-4">
      <div>
        <Button variant="secondary" asChild>
          <Link to={backLink.to}>
            <ArrowLeft />
            {backLink.label}
          </Link>
        </Button>
      </div>

      <header>
        <h2 className="text-2xl font-bold">
          {isNewJob ? "Create New Job" : job?.title || "Job Setup"}
        </h2>
        <p className="mt-1 text-base text-muted-foreground">
          Step {stepIndex + 1} of {STEPS.length} · {step.title}
        </p>
        <div className="mt-3">
          <Progress value={progress} />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {/* Step list */}
        <nav aria-label="Job setup steps" className="hidden md:block">
          <ol className="space-y-1">
            {STEPS.map((item, index) => (
              <li key={item.id}>
                <Button
                  type="button"
                  size="sm"
                  variant={index === stepIndex ? "secondary" : "ghost"}
                  disabled={isNewJob || isSubmitting}
                  aria-current={index === stepIndex ? "step" : undefined}
                  onClick={() => goToStep(index)}
                >
                  {index + 1}. {item.title}
                  {/* {item.optional && (
                    <span className="text-muted-foreground">(optional)</span>
                  )} */}
                </Button>
              </li>
            ))}
          </ol>
        </nav>

        <section className="md:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>{step.title}</CardTitle>
              {step.optional && (
                <CardDescription>
                  This step is optional. You can skip it and fill it in later
                  from the job details page.
                </CardDescription>
              )}
            </CardHeader>

            <CardContent>{content}</CardContent>

            <CardFooter>
              <div className="flex w-full items-center justify-between gap-2">
                <Button
                  type="button"
                  variant="outline"
                  disabled={isFirstStep || isSubmitting}
                  onClick={goBack}
                >
                  Back
                </Button>

                <div className="flex items-center gap-2">
                  {step.optional && (
                    <Button
                      type="button"
                      variant="ghost"
                      disabled={isSubmitting || jobId === null}
                      onClick={goNext}
                    >
                      {isLastStep ? "Skip & Finish" : "Skip"}
                    </Button>
                  )}

                  <Button
                    type="submit"
                    form={step.formId}
                    disabled={isSubmitting || waitingForJob}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader className="animate-spin" />
                        Saving...
                      </>
                    ) : isLastStep ? (
                      "Finish"
                    ) : (
                      "Save & Continue"
                    )}
                  </Button>
                </div>
              </div>
            </CardFooter>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default CreateJob;
