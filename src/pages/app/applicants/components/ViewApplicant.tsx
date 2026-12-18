import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

import { useIsMobile } from "@/hooks/use-mobile";
import JobseekerDetails from "@/pages/app/jobseekers/components/JobseekerDetails";
import ShortlistJobseeker from "@/pages/app/jobseekers/components/ShortlistJobseeker";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { PERMISSIONS } from "@/constants/role-permissions";
import StartThreadDialog from "@/pages/app/messages/components/StartThreadDialog";

interface ViewJobseekerProps {
  applicantId: number;
  /** Account id used for correspondence; falls back to applicantId. */
  userId?: number;
  /** Display name shown in the message dialog. */
  name?: string;
}

const ViewApplicant = ({ applicantId, userId, name }: ViewJobseekerProps) => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();

  const { hasPermission, hasAllPermissions } = useRolePermissions();

  // Creating a thread opens the correspondences page, so both are needed.
  const messageAction = hasAllPermissions([
    PERMISSIONS.VIEW_MESSAGES,
    PERMISSIONS.CREATE_MESSAGE,
  ]) && (
    <StartThreadDialog
      recipient={{
        userId: userId ?? applicantId,
        name: name || `Applicant #${applicantId}`,
      }}
      onCreated={(threadId) =>
        navigate(`/app/correspondences?thread=${threadId}`)
      }
    />
  );

  if (!hasPermission(PERMISSIONS.VIEW_APPLICANT_DETAILS)) {
    return null;
  }

  return (
    <>
      {isMobile ? (
        // For mobile devices
        <Drawer>
          <DrawerTrigger asChild>
            <Button size="xs" variant="secondary">
              View
            </Button>
          </DrawerTrigger>

          <DrawerContent>
            <VisuallyHidden>
              <DrawerHeader>
                <DrawerTitle />
                <DrawerDescription />
              </DrawerHeader>
            </VisuallyHidden>

            <div className="flex-1 scroll-fade overflow-y-auto p-4">
              <JobseekerDetails jobseekerId={applicantId} />
            </div>

            <DrawerFooter>
              <div className="flex items-center gap-2">
                {hasPermission(PERMISSIONS.SHORTLIST_APPLICANTS) && (
                  <ShortlistJobseeker jobseekerId={applicantId} />
                )}

                {messageAction}
              </div>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ) : (
        // For large screen devices
        <Sheet>
          <SheetTrigger asChild>
            <Button size="xs" variant="link">
              View
            </Button>
          </SheetTrigger>

          <SheetContent className="sm:max-w-3xl!">
            <VisuallyHidden>
              <SheetHeader>
                <SheetTitle />
                <SheetDescription />
              </SheetHeader>
            </VisuallyHidden>

            <div className="scrollbar overflow-y-auto px-4">
              <JobseekerDetails jobseekerId={applicantId} />
            </div>

            <SheetFooter>
              <div className="flex items-center gap-4">
                {hasPermission(PERMISSIONS.SHORTLIST_APPLICANTS) && (
                  <ShortlistJobseeker jobseekerId={applicantId} />
                )}

                {messageAction}
              </div>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )}
    </>
  );
};

export default ViewApplicant;
