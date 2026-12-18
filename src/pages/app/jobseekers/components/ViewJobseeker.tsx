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
import JobseekerDetails from "./JobseekerDetails";
import ShortlistJobseeker from "./ShortlistJobseeker";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { PERMISSIONS } from "@/constants/role-permissions";
import StartThreadDialog from "@/pages/app/messages/components/StartThreadDialog";

interface ViewJobseekerProps {
  jobseekerId: number;
  /** Account id used for correspondence; falls back to jobseekerId. */
  userId?: number;
  /** Display name shown in the message dialog. */
  name?: string;
}

const ViewJobseeker = ({ jobseekerId, userId, name }: ViewJobseekerProps) => {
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
        userId: userId ?? jobseekerId,
        name: name || `Jobseeker #${jobseekerId}`,
      }}
      onCreated={(threadId) =>
        navigate(`/app/correspondences?thread=${threadId}`)
      }
    />
  );

  if (!hasPermission(PERMISSIONS.VIEW_JOBSEEKER_DETAILS)) {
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
              <JobseekerDetails jobseekerId={jobseekerId} />
            </div>

            <DrawerFooter>
              <div className="flex items-center gap-2">
                {hasPermission(PERMISSIONS.SHORTLIST_JOBSEEKER) && (
                  <ShortlistJobseeker jobseekerId={jobseekerId} />
                )}

                {messageAction}

                {/* {hasPermission(PERMISSIONS.COLLECT_JOBSEEKER_CV) && (
                  <CollectJobseeker />
                )} */}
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
              <JobseekerDetails jobseekerId={jobseekerId} />
            </div>

            <SheetFooter>
              <div className="flex items-center gap-4">
                {hasPermission(PERMISSIONS.SHORTLIST_JOBSEEKER) && (
                  <ShortlistJobseeker jobseekerId={jobseekerId} />
                )}

                {messageAction}

                {/* {hasPermission(PERMISSIONS.COLLECT_JOBSEEKER_CV) && (
                  <CollectJobseeker />
                )} */}
              </div>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )}
    </>
  );
};

export default ViewJobseeker;
