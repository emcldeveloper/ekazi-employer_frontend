import { useNavigate, useParams } from "react-router-dom";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { useJob } from "@/hooks/jobs";
import JobActions from "./JobActions";
import BasicDetails from "./components/BasicDetails";
import KeywordsDetails from "./components/KeywordsDetails";
import JobLocationDetails from "./components/JobLocationDetails";
import ReportingDetails from "./components/ReportingDetails";
import EducationDetails from "./components/EducationDetails";
import LanguageDetails from "./components/LanguageDetails";
import SpecificationDetails from "./components/SpecificationDetails";
import DutiesDetails from "./components/DutiesDetails";
import OtherRequirementsDetails from "./components/OtherRequirementsDetails";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const JobDetails = () => {
  const { id } = useParams();
  const jobId = Number(id);

  const navigate = useNavigate();

  const { data: job } = useJob(jobId);

  return (
    <div>
      <Button variant="secondary" onClick={() => navigate(-1)} className="mb-2">
        <ArrowLeft /> Back
      </Button>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        <div className="md:col-span-2 space-y-4">
          <Card>
            <CardContent className="space-y-8">
              {/* Basic Info */}
              <BasicDetails job={job} />

              <Separator />

              {/* Job Location */}
              <JobLocationDetails job={job} />

              <Separator />

              {/* Keywords */}
              <KeywordsDetails job={job} />

              <Separator />

              {/* Reporting Structure */}
              <ReportingDetails job={job} />

              <Separator />

              {/* Education */}
              <EducationDetails job={job} />

              <Separator />

              {/* Languages */}
              <LanguageDetails job={job} />

              <Separator />

              {/* Candidate Specification */}
              <SpecificationDetails job={job} />

              <Separator />

              {/* Main Duties */}
              <DutiesDetails job={job} />

              <Separator />

              {/* Other requirements */}
              <OtherRequirementsDetails job={job} />
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-1 ">
          <div className="sticky top-20 space-y-4">
            <JobActions job={job} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
