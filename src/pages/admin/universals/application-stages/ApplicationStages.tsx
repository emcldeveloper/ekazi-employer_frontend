import { useState } from "react";
import { Search } from "lucide-react";

import type { ApplicationStage } from "@/@types/universals";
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
import { useApplicationStages } from "@/hooks/universals";
import CreateApplicationStage from "./CreateApplicationStage";
import DeleteApplicationStage from "./DeleteApplicationStage";
import UpdateApplicationStage from "./UpdateApplicationStage";

const ApplicationStages = () => {
  const [search, setSearch] = useState("");

  const { data = [], isLoading } = useApplicationStages();

  // This endpoint returns the full list, so search is done here
  const applicationStages = data.filter((applicationStage: ApplicationStage) =>
    applicationStage.stage_name?.toLowerCase().includes(search.trim().toLowerCase()),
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

        <CreateApplicationStage />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Stage number</TableHead>
            <TableHead>Stage code</TableHead>
            <TableHead>Stage name</TableHead>
            <TableHead>Hidden</TableHead>
            <TableHead>
              <div className="text-right">Actions</div>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={6}>
                <div className="py-8 text-center">
                  Loading...
                </div>
              </TableCell>
            </TableRow>
          ) : applicationStages.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6}>
                <div className="py-8 text-center">
                  {search
                    ? "No application stages found matching your search."
                    : "No application stages available."}
                </div>
              </TableCell>
            </TableRow>
          ) : (
            applicationStages.map((applicationStage: ApplicationStage, index: number) => (
              <TableRow key={applicationStage.id}>
                <TableCell>{index + 1}</TableCell>
                <TableCell>{applicationStage.stage_number}</TableCell>
                <TableCell>{applicationStage.stage_code}</TableCell>
                <TableCell>{applicationStage.stage_name}</TableCell>
                <TableCell>{applicationStage.hide ? "Yes" : "No"}</TableCell>
                <TableCell>
                  <div className="text-right">
                    <UpdateApplicationStage applicationStage={applicationStage} />
                    <DeleteApplicationStage id={applicationStage.id} />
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

export default ApplicationStages;
