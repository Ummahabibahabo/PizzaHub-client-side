"use client";

import { MenuItem } from "@/app/type.ts";
import { Search, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import ManageMenuItemsCard from "./ManageMenuItemsCard";

interface MenuSearchProps {
  reviewsItem: MenuItem[];
}

const ManageMenuSearchPage = ({ reviewsItem }: MenuSearchProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectCategory, setSelectCategory] = useState("All");

  const categories = [
    "All",
    "Classic Pizzas",
    "Vegetarian Pizzas",
    "Meat Lovers",
    "Specialty / Gourmet Pizzas",
    "Sides & Appetizers",
    "Beverages & Desserts",
  ];

  // Search and category filtering
  const searchedItem = reviewsItem.filter((item) => {
    const matchCategory =
      selectCategory === "All" || item.category === selectCategory;

    const matchSearch = item.itemName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchCategory && matchSearch;
  });

  // Reset filters
  const resetFilters = () => {
    setSearchTerm("");
    setSelectCategory("All");
  };

  return (
    <div className=" w-full bg-[#FCFAF5] p-4 md:p-6">
      <div className="w-full">
        {/* Heading */}
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={22} className="text-[#A83B3B]" />

            <h1 className="text-2xl font-bold text-[#332522] md:text-3xl">
              Manage Menu Items
            </h1>
          </div>

          <p className="mt-2 text-sm text-gray-500 md:text-base">
            View, search and manage all submitted menu items.
          </p>
        </div>

        {/* Total Items Overview */}
        <div className="my-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-2">
              <span className="h-7 w-1 rounded-full bg-[#A83B3B]"></span>

              <h2 className="text-xl font-bold text-[#332522]">
                {selectCategory === "All" ? "All Menu Items" : selectCategory}
              </h2>
            </div>

            <p className="mt-2 pl-3 text-sm text-[#887873]">
              Showing menu items based on your selected category and search.
            </p>
          </div>

          {/* Total Count Card */}
          <div className="flex items-center gap-4 rounded-2xl border border-[#E8DED4] bg-white px-5 py-3.5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F9ECE9]">
              <SlidersHorizontal size={22} className="text-[#A83B3B]" />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#99847D]">
                Total Menu Items
              </p>

              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-[#A83B3B]">
                  {searchedItem.length}
                </span>

                <span className="text-xs font-medium text-[#887873]">
                  {searchedItem.length === 1 ? "Item Found" : "Items Found"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Category Section */}
        <div className="rounded-2xl border border-[#E8DED4] bg-white p-4 shadow-sm md:p-5">
          {/* Search */}
          <label className="mb-3 block text-sm font-semibold text-[#493632]">
            Search Menu Items
          </label>

          <div className="relative w-full">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by menu item name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-[#E8DED4] bg-[#FCFAF5] py-3.5 pl-12 pr-4 text-sm text-[#332522] outline-none transition focus:border-[#A83B3B] focus:ring-2 focus:ring-[#A83B3B]/10"
            />
          </div>

          {/* Category Filter */}
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <label className="text-sm font-semibold text-[#493632]">
                Filter by Category
              </label>

              <button
                type="button"
                onClick={resetFilters}
                className="flex items-center gap-1.5 text-xs font-semibold text-[#A83B3B] transition hover:text-[#7F2929]"
              >
                <RotateCcw size={14} />
                Reset Filters
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectCategory(category)}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    selectCategory === category
                      ? "border-[#A83B3B] bg-[#A83B3B] text-white shadow-sm"
                      : "border-[#E8DED4] bg-white text-[#66534E] hover:border-[#A83B3B] hover:bg-[#F9ECE9]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Cards */}
        <div className="mt-5">
          {searchedItem.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {searchedItem.map((item) => (
                <ManageMenuItemsCard key={item._id} item={item} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#DCCBC0] bg-white px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F9ECE9]">
                <Search size={25} className="text-[#A83B3B]" />
              </div>

              <h3 className="mt-4 text-lg font-bold text-[#332522]">
                No Menu Items Found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                No menu items match your search or selected category.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-[#A83B3B] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#872D2D]"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageMenuSearchPage;
