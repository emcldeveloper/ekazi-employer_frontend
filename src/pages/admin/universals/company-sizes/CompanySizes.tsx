import { useState } from "react";
import { Search } from "lucide-react";

import type { CompanySize } from "@/@types/universals";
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
import { useCompanySizes } from "@/hooks/universals";
import CreateCompanySize from "./CreateCompanySize";
import DeleteCompanySize from "./DeleteCompanySize";
import UpdateCompanySize from "./UpdateCompanySize";

const CompanySizes = () => {
  const [search, setSearch] = useState("");

  const { data = [], isLoading } = useCompanySizes();

  // This endpoint returns the full list, so search is done here
  const companySizes = data.filter((companySize: CompanySize) =>
    companySize.name?.toLowerCase().includes(search.trim().toLowerCase()),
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

        <CreateCompanySize />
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
          ) : companySizes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3}>
                <div className="py-8 text-center">
                  {search
                    ? "No company sizes found matching your search."
                    : "No company sizes available."}
                </div>
              </TableCell>
            </TableRow>
          ) : (
            companySizes.map((companySize: CompanySize, index: number) => (
              <TableRow key={companySize.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{companySize.name}</TableCell>
                <TableCell>
                  <div className="text-right">
                    <UpdateCompanySize companySize={companySize} />
                    <DeleteCompanySize id={companySize.id} />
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

export default CompanySizes;
