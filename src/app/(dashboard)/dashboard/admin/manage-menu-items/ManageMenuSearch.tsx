"use client";

import { MenuItem } from "@/app/type.ts";
import { Search } from "lucide-react";
import { useState } from "react";
import ManageMenuItemsCard from "./ManageMenuItemsCard";

interface MenuSearchProps {
  reviewsItem: MenuItem[];
}

const ManageMenuSearchPage = ({ reviewsItem }: MenuSearchProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const matchSearch = reviewsItem.filter((item) => {
    return item.itemName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="w-full bg-[#FCFAF5] p-4 md:p-6">
      <div className="w-full">
        {/* Heading and Search */}
        <div className="mb-6 w-full">
          <h2 className="text-xl font-bold text-[#332522]">
            Manage Menu Items
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Search and manage all submitted menu items.
          </p>

          {/* Full Width Search */}
          <div className="relative mt-5 w-full">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by item name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#E8DED4] bg-white py-3 pl-11 pr-4 text-sm text-[#332522] outline-none transition placeholder:text-gray-400 focus:border-[#A83B3B] focus:ring-2 focus:ring-[#A83B3B]/10"
            />
          </div>

          <p className="mt-3 text-sm text-gray-500">
            {matchSearch.length} items found
          </p>
        </div>

        {/* Search Results */}
        {matchSearch.length > 0 ? (
          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {matchSearch.map((item) => (
              <ManageMenuItemsCard key={item._id} item={item} />
            ))}
          </div>
        ) : (
          <div className="w-full rounded-2xl border border-[#E8DED4] bg-white px-4 py-14 text-center">
            <h3 className="text-lg font-bold text-[#332522]">
              No Menu Items Found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try searching with another item name.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageMenuSearchPage;
