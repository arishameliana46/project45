import { useState } from "react";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { MetricsCard } from "@/components/dashboard/MetricsCard";
import { ReviewsChart } from "@/components/dashboard/ReviewsChart";
import { StatusChart } from "@/components/dashboard/StatusChart";
import { ReviewsTable } from "@/components/dashboard/ReviewsTable";
import { ReviewDetailModal } from "@/components/dashboard/ReviewDetailModal";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";
import { MessageSquare, AlertTriangle, AlertOctagon, Clock } from "lucide-react";

const Index = () => {
  const [selectedReview, setSelectedReview] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleReviewClick = (review: any) => {
    setSelectedReview(review);
    setIsModalOpen(true);
  };

  const handleMetricClick = (metric: string) => {
    console.log("Filter by:", metric);
    // Future: implement table filtering
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader alertCount={3} />
      
      <main className="container mx-auto p-4 md:p-6 space-y-6 animate-in">
        {/* Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricsCard
            title="Total Reviews"
            value={300}
            icon={MessageSquare}
            variant="default"
            onClick={() => handleMetricClick("total")}
          />
          <MetricsCard
            title="Reports Submitted"
            value={55}
            icon={AlertTriangle}
            variant="warning"
            onClick={() => handleMetricClick("reports")}
          />
          <MetricsCard
            title="Detected as Fake"
            value={38}
            icon={AlertOctagon}
            variant="danger"
            onClick={() => handleMetricClick("fake")}
          />
          <MetricsCard
            title="Pending Review"
            value={17}
            icon={Clock}
            variant="warning"
            onClick={() => handleMetricClick("pending")}
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ReviewsChart />
          <StatusChart />
        </div>

        {/* Main Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ReviewsTable onReviewClick={handleReviewClick} />
          </div>
          <div className="lg:col-span-1">
            <ActivityFeed />
          </div>
        </div>
      </main>

      <ReviewDetailModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        review={selectedReview}
      />
    </div>
  );
};

export default Index;
