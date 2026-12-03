import { useParams } from "react-router-dom";

/**
 * Base path for job pages, based on the current route.
 *
 * Client jobs live under /app/clients/:clientId/jobs, the employer's own jobs
 * under /app/jobs. Shared job pages use this so their links stay on the same
 * branch they were opened from.
 */
export const useJobsBasePath = () => {
  const { clientId } = useParams();

  return {
    clientId: clientId ? Number(clientId) : null,
    jobsBasePath: clientId ? `/app/clients/${clientId}/jobs` : "/app/jobs",
    // Where to land when leaving a job (e.g. after deleting it).
    listPath: clientId ? `/app/clients/${clientId}` : "/app/jobs",
  };
};
