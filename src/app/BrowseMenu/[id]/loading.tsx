export default function MenuDetailsLoading() {
  return (
    <div className="bg-[#FCFAF5] px-4 py-10 dark:bg-[#171412] md:px-8">
      {/* Back Button Skeleton */}
      <div className="mb-8 h-5 w-32 animate-pulse rounded bg-[#F1E5DC] dark:bg-[#38302B]" />

      {/* Main Details Loading Card */}
      <div className="grid gap-10 rounded-3xl border border-[#E8DED4] bg-white p-5 shadow-sm dark:border-[#38302B] dark:bg-[#25201D] md:grid-cols-2 md:p-8">
        {/* Image Skeleton */}
        <div>
          <div className="h-[320px] w-full animate-pulse rounded-2xl bg-[#F1E5DC] dark:bg-[#38302B] md:h-[450px]" />
          <div className="mt-4 grid grid-cols-4 gap-3">
            <div className="h-20 animate-pulse rounded-xl bg-[#F5ECE4] dark:bg-[#302923]" />
          </div>
        </div>

        {/* Info Skeleton */}
        <div className="flex flex-col space-y-5">
          <div className="h-7 w-32 animate-pulse rounded-full bg-[#F9EDE7] dark:bg-[#3A2724]" />
          <div className="h-10 w-3/4 animate-pulse rounded-xl bg-[#F1E5DC] dark:bg-[#38302B]" />
          <div className="h-9 w-24 animate-pulse rounded-lg bg-[#F9EDE7] dark:bg-[#3A2724]" />

          <div className="space-y-2.5 pt-3">
            <div className="h-4 w-full animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
            <div className="h-4 w-full animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
          </div>

          <div className="h-16 w-full animate-pulse rounded-xl bg-[#FCFAF5] dark:bg-[#171412]" />
          <div className="mt-4 h-14 w-full animate-pulse rounded-xl bg-[#F9EDE7] dark:bg-[#3A2724]" />
        </div>
      </div>

      {/* Vendor Card Loading Skeleton */}
      <div className="mt-10 rounded-3xl border border-[#EFE5DC] bg-white p-6 shadow-sm dark:border-[#38302B] dark:bg-[#25201D]">
        <div className="mb-6 h-6 w-44 animate-pulse rounded bg-[#F1E5DC] dark:bg-[#38302B]" />
        <div className="flex items-center gap-5">
          <div className="h-20 w-20 animate-pulse rounded-full bg-[#F1E5DC] dark:bg-[#38302B]" />
          <div className="space-y-2.5">
            <div className="h-4 w-40 animate-pulse rounded bg-[#F1E5DC] dark:bg-[#38302B]" />
            <div className="h-3.5 w-52 animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
            <div className="h-3.5 w-32 animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
          </div>
        </div>
      </div>
    </div>
  );
}

