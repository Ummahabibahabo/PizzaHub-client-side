import {
  LoadingCardGrid,
  LoadingStatCard,
} from "@/components/shared/LoadingCard";

export default function DashboardLoading() {
  return (
    <div className="space-y-8 p-4 md:p-6">
      {/* Header Skeleton */}
      <div className="space-y-2">
        <div className="h-5 w-28 animate-pulse rounded-full bg-[#F9EDE7] dark:bg-[#3A2724]" />
        <div className="h-8 w-56 animate-pulse rounded-lg bg-[#F1E5DC] dark:bg-[#38302B]" />
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <LoadingStatCard />
        <LoadingStatCard />
        <LoadingStatCard />
      </div>

      {/* Content Cards */}
      <LoadingCardGrid count={3} />
    </div>
  );
}

