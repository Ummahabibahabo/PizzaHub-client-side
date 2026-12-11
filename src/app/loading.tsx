import {
  LoadingCardGrid,
  LoadingStatCard,
} from "@/components/shared/LoadingCard";

export default function HomeLoading() {
  return (
    <div className="py-8">
      {/* Banner Loading Skeleton */}
      <div className="h-[460px] w-full animate-pulse rounded-3xl border border-[#E8DED4] bg-white p-8 dark:border-[#38302B] dark:bg-[#25201D] md:h-[520px] md:p-12">
        <div className="flex h-full flex-col justify-center space-y-5">
          <div className="h-7 w-56 rounded-full bg-[#F9EDE7] dark:bg-[#3A2724]" />
          <div className="h-12 w-full max-w-xl rounded-xl bg-[#F1E5DC] dark:bg-[#38302B]" />
          <div className="h-12 w-3/4 max-w-md rounded-xl bg-[#F1E5DC] dark:bg-[#38302B]" />
          <div className="h-5 w-full max-w-lg rounded bg-[#F5ECE4] dark:bg-[#302923]" />

          <div className="flex gap-4 pt-3">
            <div className="h-12 w-44 rounded-full bg-[#F9EDE7] dark:bg-[#3A2724]" />
            <div className="h-12 w-40 rounded-full bg-[#F5ECE4] dark:bg-[#302923]" />
          </div>
        </div>
      </div>

      {/* Featured Menu Loading Cards */}
      <div className="py-14">
        <div className="mb-8 flex items-end justify-between border-b border-[#E8DED4] pb-5 dark:border-[#38302B]">
          <div className="space-y-2">
            <div className="h-5 w-24 animate-pulse rounded-full bg-[#F9EDE7] dark:bg-[#3A2724]" />
            <div className="h-8 w-56 animate-pulse rounded-lg bg-[#F1E5DC] dark:bg-[#38302B]" />
          </div>
          <div className="h-10 w-32 animate-pulse rounded-full bg-[#F5ECE4] dark:bg-[#302923]" />
        </div>

        <LoadingCardGrid count={6} />
      </div>

      {/* Categories Loading Cards */}
      <div className="py-10">
        <div className="mx-auto mb-8 flex max-w-md flex-col items-center space-y-2">
          <div className="h-5 w-28 animate-pulse rounded-full bg-[#F9EDE7] dark:bg-[#3A2724]" />
          <div className="h-8 w-48 animate-pulse rounded-lg bg-[#F1E5DC] dark:bg-[#38302B]" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <LoadingStatCard key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

