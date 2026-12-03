import { Navigate, Outlet } from "react-router-dom";
import { useRolePermissions } from "@/hooks/useRolePermissions";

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
  redirectTo = "/app/dashboard",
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
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
