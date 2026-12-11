import Link from "next/link";
import { ArrowLeft, Pizza, Search } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center py-12">
      <div className="w-full max-w-xl rounded-3xl border border-[#E8DED4] bg-white px-6 py-12 text-center shadow-sm dark:border-[#38302B] dark:bg-[#25201D] md:px-10">
        {/* Icon Badge */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-[#F9EDE7] text-[#A83B3B] dark:bg-[#3A2724] dark:text-[#FFD7C8]">
          <Pizza size={38} />
        </div>

        {/* 404 Tag */}
        <span className="mt-6 inline-block rounded-full bg-[#F9EDE7] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#A83B3B] dark:bg-[#3A2724] dark:text-[#F2B8B5]">
          404 • Page Not Found
        </span>

        {/* Title */}
        <h1 className="mt-4 text-2xl font-extrabold text-[#302923] dark:text-white sm:text-3xl">
          Oops! This Pizza Slice Is Missing
        </h1>

        {/* Description */}
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#554D46] dark:text-[#b8ada5]">
          The page you are looking for does not exist or may have been moved.
          Let&apos;s get you back to hot and fresh pizzas!
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#A83B3B] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#862D2D]"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <Link
            href="/BrowseMenu"
            className="inline-flex items-center gap-2 rounded-full border border-[#E8DED4] bg-[#FCFAF5] px-6 py-3 text-sm font-semibold text-[#302923] transition hover:border-[#A83B3B] hover:text-[#A83B3B] dark:border-[#38302B] dark:bg-[#171412] dark:text-[#E8DED5]"
          >
            <Search size={16} />
            Explore Pizza Menu
          </Link>
        </div>
      </div>
    </section>
  );
}

