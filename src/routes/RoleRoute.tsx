import { Navigate, Outlet } from "react-router-dom";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { ROLES } from "@/constants/role-permissions";

type RoleRouteProps = {
  roles?: number[];
  accountTypes?: string[];
  permission?: string;
  redirectTo?: string;
};

const RoleRoute = ({
  roles,
  accountTypes,
  permission,
  redirectTo,
}: RoleRouteProps) => {
  const { hasRole, hasAccountType, hasPermission, isLoading } =
    useRolePermissions();

  if (isLoading) {
    return null;
  }

  const allowed =
    (!roles || hasRole(...roles)) &&
    (!accountTypes || hasAccountType(...accountTypes)) &&
    (!permission || hasPermission(permission));

  if (!allowed) {
    // Send each role to its own home so a blocked user never bounces
    // between the /app and /admin guards.
    const home = hasRole(ROLES.ADMIN)
      ? "/admin/dashboard"
      : hasRole(ROLES.EMPLOYER, ROLES.RECRUITER)
        ? "/app/dashboard"
        : "/login";

    return <Navigate to={redirectTo ?? home} replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
