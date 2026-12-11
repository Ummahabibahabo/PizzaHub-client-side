"use client";

import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { Pizza } from "lucide-react";
import { MenuItem, RatingInfo } from "../type.ts";
import BrowseMenuCard from "./BrowseMenuCard";
import FilterByLocationPage from "./FilterByLocation";
import SortByPrice from "./SortByPrice";

interface BrowseSearchProps {
  browseData: MenuItem[];
  initialCategory?: string;
  itemRatings?: Record<string, RatingInfo>;
}

const BrowseSearchPage = ({
  browseData,
  initialCategory = "All",
  itemRatings = {},
}: BrowseSearchProps) => {
  console.log("Browse Data", browseData);
  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Category state
  const [selectCategory, setSelectCategory] = useState(initialCategory);

  // Location state
  const [selectLocation, setSelectLocation] = useState("");

  // Sort price state
  const [sortPrice, setSortPrice] = useState("");

  // Categories
  const categories = [
    "All",
    "Classic Pizzas",
    "Vegetarian Pizzas",
    "Meat Lovers",
    "Specialty / Gourmet Pizzas",
    "Sides & Appetizers",
    "Beverages & Desserts",
  ];

  // Filter Menu Items
  const filteredItemMenu = browseData.filter((item) => {
    // Filter by category
    const matchesCategory =
      selectCategory === "All" || item.category === selectCategory;

    // Filter by search
    const matchesSearch = item.itemName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    // Filter by location
    const matchesLocation =
      selectLocation === "" ||
      item.location.toLowerCase().includes(selectLocation.toLowerCase());

    return matchesCategory && matchesSearch && matchesLocation;
  });

  // Sort by price
  if (sortPrice === "low-to-high") {
    filteredItemMenu.sort((a, b) => Number(a.price) - Number(b.price));
  }

  if (sortPrice === "high-to-low") {
    filteredItemMenu.sort((a, b) => Number(b.price) - Number(a.price));
  }

  return (
    <div>
      {/* Menu Count */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E8DED4] pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#332522]">
            {selectCategory === "All" ? "Explore All Pizzas" : selectCategory}
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Find your next favorite pizza
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#E8DED4] bg-white px-4 py-2">
          <Pizza size={17} className="text-[#A83B3B]" />

          <span className="text-sm font-semibold text-[#332522]">
            {filteredItemMenu.length}
          </span>

          <span className="text-sm text-gray-500">Items Available</span>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-10">
        <CiSearch
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search Menu by itemName..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-gray-300 py-3 pl-12"
        />
      </div>

      {/* Category, Location and Price Filter */}
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectCategory(category)}
              className={`rounded-xl px-3 py-2 text-sm font-medium ${selectCategory === category
                  ? "bg-[#A53A37] text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-[#C5F2A5]"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Filter By Location */}
        <FilterByLocationPage
          selectLocation={selectLocation}
          onLocationChange={setSelectLocation}
        />

        {/* Sort By Price */}
        <SortByPrice sortPrice={sortPrice} setSortPrice={setSortPrice} />
      </div>

      {/* Menu Cards */}
      {filteredItemMenu.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredItemMenu.map((item) => (
            <BrowseMenuCard
              item={item}
              ratingInfo={itemRatings[item._id]}
              key={item._id}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h2 className="text-xl font-semibold text-[#332522]">
            No Menu Items Found
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Try another pizza name or location.
          </p>
        </div>
      )}
    </div>
  );
};

export default BrowseSearchPage;
