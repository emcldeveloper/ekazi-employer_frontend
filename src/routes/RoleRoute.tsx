import { Navigate, Outlet } from "react-router-dom";
import { useRolePermissions } from "@/hooks/useRolePermissions";

type RoleRouteProps = {
  roles: number[];
  permission?: string;
  redirectTo?: string;
};

const RoleRoute = ({
  roles,
  permission,
  redirectTo = "/app/dashboard",
}: RoleRouteProps) => {
  const { hasRole, hasPermission, isLoading } = useRolePermissions();

  if (isLoading) {
    return null;
  }

  const allowed =
    hasRole(...roles) && (!permission || hasPermission(permission));

  if (!allowed) {
    return <Navigate to={redirectTo} replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
