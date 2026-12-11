import { LoadingCardGrid } from "@/components/shared/LoadingCard";

export default function BrowseMenuLoading() {
  return (
    <section className="bg-[#FCFAF5] px-4 py-12 dark:bg-[#171412] md:px-8 lg:px-12">
      {/* Header Skeleton */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DED4] pb-4 dark:border-[#38302B]">
        <div className="space-y-2">
          <div className="h-6 w-48 animate-pulse rounded-lg bg-[#F1E5DC] dark:bg-[#38302B]" />
          <div className="h-4 w-36 animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
        </div>

        <div className="h-10 w-36 animate-pulse rounded-full bg-white dark:bg-[#25201D]" />
      </div>

      {/* Search Bar Skeleton */}
      <div className="mb-8 h-12 w-full animate-pulse rounded-xl border border-[#E8DED4] bg-white dark:border-[#38302B] dark:bg-[#25201D]" />

      {/* Category Filter Pills Skeleton */}
      <div className="mb-10 flex flex-wrap gap-3">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className="h-9 w-32 animate-pulse rounded-xl bg-white border border-[#E8DED4] dark:border-[#38302B] dark:bg-[#25201D]"
          />
        ))}
      </div>

      {/* Menu Cards Loading Grid */}
      <LoadingCardGrid count={6} />
    </section>
  );
}

