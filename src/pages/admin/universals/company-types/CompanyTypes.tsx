import { useState } from "react";
import { Search } from "lucide-react";

import type { CompanyType } from "@/@types/universals";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useCompanyTypes } from "@/hooks/universals";
import CreateCompanyType from "./CreateCompanyType";
import DeleteCompanyType from "./DeleteCompanyType";
import UpdateCompanyType from "./UpdateCompanyType";

const CompanyTypes = () => {
  const [search, setSearch] = useState("");

  const { data = [], isLoading } = useCompanyTypes();

  // This endpoint returns the full list, so search is done here
  const companyTypes = data.filter((companyType: CompanyType) =>
    companyType.type_name?.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <div className="space-y-4">
      <div className="mb-4 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full max-w-md">
          <InputGroup>
            <InputGroupInput
              placeholder="Search ..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
              }}
            />

            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
        </div>

        <CreateCompanyType />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>
              <div className="text-right">Actions</div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={3}>
                <div className="py-8 text-center">
                  Loading...
                </div>
              </TableCell>
            </TableRow>
          ) : companyTypes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3}>
                <div className="py-8 text-center">
                  {search
                    ? "No company types found matching your search."
                    : "No company types available."}
                </div>
              </TableCell>
            </TableRow>
          ) : (
            companyTypes.map((companyType: CompanyType, index: number) => (
              <TableRow key={companyType.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{companyType.type_name}</TableCell>
                <TableCell>
                  <div className="text-right">
                    <UpdateCompanyType companyType={companyType} />
                    <DeleteCompanyType id={companyType.id} />
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default CompanyTypes;
