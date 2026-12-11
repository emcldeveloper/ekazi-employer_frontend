import { useState } from "react";
import { Search } from "lucide-react";

import type { MetaKeywordData } from "@/@types/universals";
import { DataPagination } from "@/components/data-pagination";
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
import { useMetaKeywords } from "@/hooks/universals";
import { useDebounce } from "@/hooks/useDebounce";
import CreateMetaKeyword from "./CreateMetaKeyword";
import DeleteMetaKeyword from "./DeleteMetaKeyword";
import UpdateMetaKeyword from "./UpdateMetaKeyword";

const MetaKeywords = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(25);

  const debouncedSearch = useDebounce(search, 500);

  const { data: metaKeywordsData, isLoading } = useMetaKeywords({
    search: debouncedSearch,
    page,
    limit: perPage,
  });

  const metaKeywords: MetaKeywordData[] = metaKeywordsData?.data ?? [];
  const totalPages =
    metaKeywordsData?.total_pages ?? metaKeywordsData?.pagination?.totalPages ?? 1;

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
                setPage(1);
              }}
            />

            <InputGroupAddon>
              <Search />
            </InputGroupAddon>
          </InputGroup>
        </div>

        <CreateMetaKeyword />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Entity type</TableHead>
            <TableHead>
              <div className="text-right">Actions</div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={4}>
                <div className="py-8 text-center">
                  Loading...
                </div>
              </TableCell>
            </TableRow>
          ) : metaKeywords.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4}>
                <div className="py-8 text-center">
                  {search
                    ? "No meta keywords found matching your search."
                    : "No meta keywords available."}
                </div>
              </TableCell>
            </TableRow>
          ) : (
            metaKeywords.map((metaKeyword: MetaKeywordData, index: number) => (
              <TableRow key={metaKeyword.id}>
                <TableCell>{(page - 1) * perPage + index + 1}</TableCell>
                <TableCell>
                  <div className="max-w-xs truncate" title={metaKeyword.name}>
                    {metaKeyword.name}
                  </div>
                </TableCell>
                <TableCell>{metaKeyword.entity_type}</TableCell>
                <TableCell>
                  <div className="text-right">
                    <UpdateMetaKeyword metaKeyword={metaKeyword} />
                    <DeleteMetaKeyword id={metaKeyword.id} />
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {metaKeywords.length > 0 && (
        <DataPagination
          page={page}
          perPage={perPage}
          totalPages={totalPages}
          onPageChange={setPage}
          onPerPageChange={setPerPage}
        />
      )}
    </div>
  );
};

export default MetaKeywords;
