import React from "react";

// Single menu card loading skeleton
export const LoadingCard = () => {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8DED4] bg-white shadow-sm dark:border-[#38302B] dark:bg-[#25201D]">
      {/* Image Skeleton */}
      <div className="relative h-52 w-full animate-pulse bg-[#F1E5DC] dark:bg-[#38302B]">
        <div className="absolute left-3 top-3 h-6 w-24 rounded-full bg-white/70 dark:bg-[#25201D]/70" />
      </div>

      {/* Content Skeleton */}
      <div className="p-5">
        {/* Title and Price */}
        <div className="flex items-center justify-between gap-3">
          <div className="h-5 w-2/3 animate-pulse rounded-lg bg-[#F1E5DC] dark:bg-[#38302B]" />
          <div className="h-6 w-14 animate-pulse rounded-full bg-[#F9EDE7] dark:bg-[#3A2724]" />
        </div>

        {/* Description Lines */}
        <div className="mt-3 space-y-2">
          <div className="h-3.5 w-full animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
          <div className="h-3.5 w-4/5 animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
        </div>

        {/* Location */}
        <div className="mt-4 h-9 w-full animate-pulse rounded-xl bg-[#FCFAF5] dark:bg-[#1D1916]" />

        {/* Vendor & Button */}
        <div className="mt-5 flex items-center justify-between border-t border-[#E8DED4] pt-4 dark:border-[#38302B]">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 animate-pulse rounded-full bg-[#F1E5DC] dark:bg-[#38302B]" />
            <div className="space-y-1.5">
              <div className="h-2.5 w-16 animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
              <div className="h-3.5 w-24 animate-pulse rounded bg-[#F1E5DC] dark:bg-[#38302B]" />
            </div>
          </div>

          <div className="h-9 w-24 animate-pulse rounded-xl bg-[#F9EDE7] dark:bg-[#3A2724]" />
        </div>
      </div>
    </div>
  );
};

// Grid of loading cards
export const LoadingCardGrid = ({ count = 6 }: { count?: number }) => {
  const cards = Array.from({ length: count });

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {cards.map((_, index) => (
        <LoadingCard key={index} />
      ))}
    </div>
  );
};

// Small stat / category loading card
export const LoadingStatCard = () => {
  return (
    <div className="rounded-2xl border border-[#E8DED4] bg-white p-6 shadow-sm dark:border-[#38302B] dark:bg-[#25201D]">
      <div className="flex items-center justify-between">
        <div className="h-12 w-12 animate-pulse rounded-xl bg-[#F9EDE7] dark:bg-[#3A2724]" />
        <div className="h-6 w-16 animate-pulse rounded-full bg-[#F5ECE4] dark:bg-[#302923]" />
      </div>

      <div className="mt-5 h-5 w-1/2 animate-pulse rounded-lg bg-[#F1E5DC] dark:bg-[#38302B]" />
      <div className="mt-2 h-3.5 w-full animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
      <div className="mt-1.5 h-3.5 w-3/4 animate-pulse rounded bg-[#F5ECE4] dark:bg-[#302923]" />
    </div>
  );
};

