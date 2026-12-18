import { getPermissions } from "@/services/universals/permissions.service";
import { useQuery } from "@tanstack/react-query";

export const usePermissions = ({
  search = "",
  page = 1,
  limit = 100,
  guard_name = "",
}) => {
  return useQuery({
    queryFn: () => getPermissions(search, page, limit, guard_name),
    queryKey: ["permissions", search, page, limit, guard_name],
  });
};
