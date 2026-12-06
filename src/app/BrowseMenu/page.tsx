import { browseMenu } from "@/lib/actions/browseMenu";
import { MenuItem } from "../type.ts";
import BrowseSearchPage from "./BrowseSearch";
import { Pizza } from "lucide-react";

const BrowseMenuPage = async () => {
  const browseData: MenuItem[] = await browseMenu();

  return (
    <section className="min-h-screen bg-[#FCFAF5] px-4 py-12 md:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#A83B3B]">
            Explore Our Collection
          </p>

          <h1 className="text-3xl font-bold text-[#332522] md:text-4xl">
            Browse Our Menu
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500">
            Discover delicious pizzas from our local food vendors. Find your
            favorite taste and explore something new.
          </p>
        </div>

        {/* Menu Count */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DED4] pb-4">
          <div>
            <h2 className="text-lg font-bold text-[#332522]">
              Explore All Pizzas
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Find your next favorite pizza
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#E8DED4] bg-white px-4 py-2">
            <Pizza size={17} className="text-[#A83B3B]" />
            <span className="text-sm font-semibold text-[#332522]">
              {browseData.length}
            </span>
            <span className="text-sm text-gray-500">Items Available</span>
          </div>
        </div>

        {/* Search and Filter */}
        <BrowseSearchPage browseData={browseData} />
      </div>
    </section>
  );
};

export default BrowseMenuPage;
