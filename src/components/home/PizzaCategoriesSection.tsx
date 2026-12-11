"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CupSoda,
  Flame,
  Leaf,
  Pizza,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { CategoryCount } from "@/app/type.ts";

interface PizzaCategoriesSectionProps {
  categoryCounts: CategoryCount[];
}

const categoryList = [
  {
    name: "Classic Pizzas",
    description: "Timeless mozzarella, tomato sauce, and traditional crusts.",
    icon: Pizza,
  },
  {
    name: "Vegetarian Pizzas",
    description: "Garden-fresh veggies, herbs, olives, and rich cheese.",
    icon: Leaf,
  },
  {
    name: "Meat Lovers",
    description: "Loaded with pepperoni, smoky sausage, and savory meats.",
    icon: Flame,
  },
  {
    name: "Specialty / Gourmet Pizzas",
    description: "Chef-crafted combinations with bold artisan flavors.",
    icon: Sparkles,
  },
  {
    name: "Sides & Appetizers",
    description: "Crispy garlic bread, cheesy bites, and warm starters.",
    icon: UtensilsCrossed,
  },
  {
    name: "Beverages & Desserts",
    description: "Chilled drinks and sweet treats to complete your meal.",
    icon: CupSoda,
  },
];

const PizzaCategoriesSection = ({
  categoryCounts,
}: PizzaCategoriesSectionProps) => {
  // Helper function to get item count from database result
  const getItemCount = (categoryName: string) => {
    const found = categoryCounts.find((cat) => cat.name === categoryName);
    return found ? found.count : 0;
  };

  return (
    <section id="categories" className="py-12">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 text-center"
      >
        <span className="inline-block rounded-full bg-[#F9EDE7] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#A83B3B] dark:bg-[#3A2724] dark:text-[#F2B8B5]">
          Explore By Taste
        </span>
        <h2 className="mt-2 text-2xl font-extrabold text-[#302923] dark:text-white md:text-3xl">
          Pizza Categories
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#554D46] dark:text-[#b8ada5]">
          Pick your favorite category below to discover freshly approved menu
          items.
        </p>
      </motion.div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categoryList.map((category, index) => {
          const IconComponent = category.icon;
          const count = getItemCount(category.name);

          return (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
            >
              <Link
                href={`/BrowseMenu?category=${encodeURIComponent(category.name)}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E8DED4] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#A83B3B] hover:bg-[#FFFDF9] hover:shadow-lg dark:border-[#38302B] dark:bg-[#25201D]"
              >
                {/* Top Accent Line */}
                <div className="absolute inset-x-0 top-0 h-1 bg-[#F1E5DC] transition-colors duration-300 group-hover:bg-[#A83B3B] dark:bg-[#38302B]" />

                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F9EDE7] text-[#A83B3B] transition duration-300 group-hover:bg-[#A83B3B] group-hover:text-white dark:bg-[#3A2724]">
                      <IconComponent size={22} />
                    </div>

                    <span className="rounded-full border border-[#E8DED4] bg-[#FCFAF5] px-3 py-1 text-xs font-semibold text-[#554D46] dark:border-[#38302B] dark:bg-[#171412] dark:text-[#b8ada5]">
                      {count} {count === 1 ? "Item" : "Items"}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#302923] transition group-hover:text-[#A83B3B] dark:text-white">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-[#b8ada5]">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#A83B3B]">
                  <span>Explore Category</span>
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default PizzaCategoriesSection;
