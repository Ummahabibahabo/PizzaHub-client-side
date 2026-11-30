import { browseMenu } from "@/lib/actions/browseMenu";

import BrowseMenuCard from "./BrowseMenuCard";
import { MenuItem } from "../type.ts";

const BrowseMenuPage = async () => {
  const browseData: MenuItem[] = await browseMenu();

  return (
    <section className=" bg-[#FCFAF5] px-4 py-12 md:px-8 lg:px-12">
      <div>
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

        {/* Menu Cards */}
        {browseData.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {browseData.map((item) => (
              <BrowseMenuCard item={item} key={item._id} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <h2 className="text-xl font-semibold text-[#332522]">
              No Menu Items Available
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Please check back later.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BrowseMenuPage;
