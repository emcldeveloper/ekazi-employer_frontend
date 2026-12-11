import type { Major } from "@/@types/universals";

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
import { useMajors } from "@/hooks/universals";
import { Search } from "lucide-react";
import { useState } from "react";
import CreateMajor from "./CreateMajor";
import UpdateMajor from "./UpdateMajor";
import DeleteMajor from "./DeleteMajor";
import { capitalizeText } from "@/utils/helpers";
import { useDebounce } from "@/hooks/useDebounce";
import { DataPagination } from "@/components/data-pagination";

const Majors = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(25);

  const debouncedSearch = useDebounce(search, 500);

  const { data: majorsData, isLoading } = useMajors({
    search: debouncedSearch,
    page,
    limit: perPage,
  });

  const majors = majorsData?.data ?? [];

  return (
    <div className="space-y-4">
      <div className="mb-4 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <InputGroup className="max-w-md">
          <InputGroupInput
            placeholder="Search ..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />

          <InputGroupAddon>
            <Search className="h-4 w-4" />
          </InputGroupAddon>
        </InputGroup>

        <CreateMajor />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Name</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={3} className="h-24 text-center">
                Loading majors...
              </TableCell>
            </TableRow>
          ) : majors.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3} className="h-24 text-center">
                {search
                  ? "No majors found matching your search."
                  : "No majors available."}
              </TableCell>
            </TableRow>
          ) : (
            majors.map((major: Major, index: number) => (
              <TableRow key={major.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{capitalizeText(major.name)}</TableCell>
                <TableCell className="text-right">
                  <div>
                    <UpdateMajor major={major} />
                    <DeleteMajor id={major.id} />
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {majors.length > 0 && (
        <DataPagination
          page={majorsData?.current_page}
          perPage={majorsData?.per_page}
          totalPages={majorsData?.total_pages}
          onPageChange={setPage}
          onPerPageChange={setPerPage}
        />
      )}
    </div>
  );
};

export default Majors;
