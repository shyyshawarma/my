import Navbar from "@/components/Navbar";
import QuerySection from "@/components/QuerySection";
import DashboardMetrics from "@/components/DashboardMetrics";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 flex overflow-hidden">
        {/* Left Half - Query Section */}
        <div className="w-1/2 border-r border-border overflow-y-auto">
          <QuerySection />
        </div>
        
        {/* Right Half - Dashboard Metrics */}
        <div className="w-1/2 overflow-y-auto">
          <DashboardMetrics />
        </div>
      </main>
    </div>
  );
};

export default Index;
