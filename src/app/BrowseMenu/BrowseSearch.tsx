"use client";
import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { MenuItem } from "../type.ts";
import BrowseMenuCard from "./BrowseMenuCard";
import FilterByLocationPage from "./FilterByLocation";
import SortByPrice from "./SortByPrice";
interface BrowseSearchProps {
  browseData: MenuItem[];
}
const BrowseSearchPage = ({ browseData }: BrowseSearchProps) => {
  console.log("browseData", browseData);
  // search state
  const [searchTerm, setSearchTerm] = useState("");
  // category state
  const [selectCategory, setSelectCategory] = useState("All");
  // Location state
  const [selectLocation, setSelectLocation] = useState("");
  // sortPrice
  const [sortPrice, setSortPrice] = useState("");
  //   categories
  const categories = [
    "All",
    "Classic Pizzas",
    "Vegetarian Pizzas",
    "Meat Lovers",
    "Specialty / Gourmet Pizzas",
    "Sides & Appetizers",
    "Beverages & Desserts",
  ];
  const filteredItemMenu = browseData.filter((item) => {
    // filter by category
    const matchesCategory =
      selectCategory === "All" || item.category === selectCategory;
    // Filter by search
    const matchesSearch = item.itemName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    // Filter By Location
    const matchesLocation =
      selectLocation === "" ||
      item.location.toLowerCase().includes(selectLocation.toLowerCase());
    return matchesCategory && matchesSearch && matchesLocation;
  });
  // sortByPrice
  if (sortPrice === "low-to-high") {
    filteredItemMenu.sort((a, b) => Number(a.price) - Number(b.price));
  }
  if (sortPrice === "high-to-low") {
    filteredItemMenu.sort((a, b) => Number(b.price) - Number(a.price));
  }
  return (
    <div>
      {/* searchInputs */}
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
          className="w-full rounded-lg border border-gray-300 py-3 pl-12 "
        />
      </div>
      {/* searchByCategory */}
      <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-wrap justify-center gap-3 lg:justify-start mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectCategory(category)}
              className={`rounded-xl px-3 py-2 text-sm font-medium ${
                selectCategory === category
                  ? "bg-[#A53A37] text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-[#C5F2A5]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        {/* filter by location */}
        <FilterByLocationPage
          selectLocation={selectLocation}
          onLocationChange={setSelectLocation}
        ></FilterByLocationPage>
        <SortByPrice
          sortPrice={sortPrice}
          setSortPrice={setSortPrice}
        ></SortByPrice>
      </div>

      {/* MenuCard */}
      {filteredItemMenu.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItemMenu.map((item) => (
            <BrowseMenuCard item={item} key={item._id}></BrowseMenuCard>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <h2 className="text-xl font-semibold text-[#332522]">
            No Menu Items Found
          </h2>
          <p className="mt-2 text-sm text-gray-500">Try another pizza name.</p>
        </div>
      )}
    </div>
  );
};

export default BrowseSearchPage;
