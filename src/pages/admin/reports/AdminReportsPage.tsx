import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTrends } from "@/hooks/reports";
import { TrendsChart } from "./components/TrendsChart";
import { TrendsReport } from "./components/TrendsReport";

const AdminReportsPage = () => {
  const { data: trendsData, isLoading, isError } = useTrends();

  // Both designs stay here until one is chosen.
  return (
    <Tabs defaultValue="report">
      <TabsList>
        <TabsTrigger value="report">Full report</TabsTrigger>
        <TabsTrigger value="chart">Single chart</TabsTrigger>
      </TabsList>
      <TabsContent value="report">
        <TrendsReport
          trends={trendsData?.data}
          isLoading={isLoading}
          isError={isError}
        />
      </TabsContent>
      <TabsContent value="chart">
        <TrendsChart trends={trendsData?.data} isLoading={isLoading} />
      </TabsContent>
    </Tabs>
  );
};

export default AdminReportsPage;
