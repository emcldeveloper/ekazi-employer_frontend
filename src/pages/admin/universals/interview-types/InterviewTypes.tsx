import { useState } from "react";
import { Search } from "lucide-react";

import type { InterviewType } from "@/@types/applications";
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
import { useInterviewTypes } from "@/hooks/universals";
import CreateInterviewType from "./CreateInterviewType";
import DeleteInterviewType from "./DeleteInterviewType";
import UpdateInterviewType from "./UpdateInterviewType";

const InterviewTypes = () => {
  const [search, setSearch] = useState("");

  const { data = [], isLoading } = useInterviewTypes();

  // This endpoint returns the full list, so search is done here
  const interviewTypes = data.filter((interviewType: InterviewType) =>
    interviewType.name?.toLowerCase().includes(search.trim().toLowerCase()),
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

        <CreateInterviewType />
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
          ) : interviewTypes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={3}>
                <div className="py-8 text-center">
                  {search
                    ? "No interview types found matching your search."
                    : "No interview types available."}
                </div>
              </TableCell>
            </TableRow>
          ) : (
            interviewTypes.map((interviewType: InterviewType, index: number) => (
              <TableRow key={interviewType.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{interviewType.name}</TableCell>
                <TableCell>
                  <div className="text-right">
                    <UpdateInterviewType interviewType={interviewType} />
                    <DeleteInterviewType id={interviewType.id} />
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

export default InterviewTypes;
