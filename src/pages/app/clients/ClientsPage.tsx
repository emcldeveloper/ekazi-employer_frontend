import { useState } from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DataPagination } from "@/components/data-pagination";

import { useClients } from "@/hooks/clients";
import { useDebounce } from "@/hooks/useDebounce";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { PERMISSIONS } from "@/constants/role-permissions";
import type { RecruiterClientListItem } from "@/@types/clients";
import { formatDate } from "@/utils/helpers";
import CreateClient from "./components/CreateClient";
import DeleteClient from "./components/DeleteClient";
import UpdateClient from "./components/UpdateClient";

const getContactName = (client: RecruiterClientListItem) =>
  [client.first_name, client.middle_name, client.last_name]
    .filter(Boolean)
    .join(" ") || "—";

const ClientsPage = () => {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");

  const debouncedSearch = useDebounce(search, 500);

  const { hasPermission } = useRolePermissions();

  const { data: clientsData, isLoading } = useClients({
    page,
    limit: perPage,
    search: debouncedSearch,
  });

  const clients = clientsData?.data ?? [];
  const pagination = clientsData?.pagination;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Clients</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage the client companies you recruit for.
        </p>
      </div>

      <Card>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="w-full max-w-md">
                <InputGroup>
                  <InputGroupInput
                    placeholder="Search client..."
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                  />

                  <InputGroupAddon>
                    <Search />
                  </InputGroupAddon>
                </InputGroup>
              </div>

              {hasPermission(PERMISSIONS.CREATE_CLIENT) && <CreateClient />}
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Client Type</TableHead>
                  <TableHead>Date Added</TableHead>
                  <TableHead>
                    <span className="flex justify-end">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <div className="flex h-40 items-center justify-center">
                        <Spinner />
                      </div>
                    </TableCell>
                  </TableRow>
                ) : clients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5}>
                      <p className="py-10 text-center text-muted-foreground">
                        No clients found.
                      </p>
                    </TableCell>
                  </TableRow>
                ) : (
                  clients.map((client) => (
                    <TableRow key={client.id}>
                      <TableCell>
                        <span className="font-medium">{client.client_name}</span>
                      </TableCell>

                      <TableCell>{getContactName(client)}</TableCell>

                      <TableCell>{client.client_type || "—"}</TableCell>

                      <TableCell>{formatDate(client.created_at)}</TableCell>

                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          {hasPermission(PERMISSIONS.VIEW_CLIENT_DETAILS) && (
                            <Button asChild size="sm" variant="link">
                              <Link to={`/app/clients/${client.id}`}>View</Link>
                            </Button>
                          )}

                          {hasPermission(PERMISSIONS.EDIT_CLIENT) && (
                            <UpdateClient clientId={client.id} />
                          )}

                          {hasPermission(PERMISSIONS.DELETE_CLIENT) && (
                            <DeleteClient
                              clientId={client.id}
                              clientName={client.client_name}
                            />
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>

            {clients.length > 0 && (
              <DataPagination
                page={pagination?.page ?? page}
                perPage={pagination?.limit ?? perPage}
                totalPages={pagination?.total_pages ?? 1}
                onPageChange={setPage}
                onPerPageChange={setPerPage}
              />
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClientsPage;
