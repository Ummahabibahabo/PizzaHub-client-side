"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin, Pizza } from "lucide-react";
import { MenuItem } from "@/app/type.ts";

interface FeaturedMenuSectionProps {
  featuredMenus: MenuItem[];
}

const FeaturedMenuSection = ({ featuredMenus }: FeaturedMenuSectionProps) => {
  return (
    <section id="featured" className="py-14">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-9 flex flex-wrap items-end justify-between gap-4 border-b border-[#E8DED4] pb-5 dark:border-[#38302B]"
      >
        <div>
          <span className="inline-block rounded-full bg-[#F9EDE7] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#A83B3B] dark:bg-[#3A2724] dark:text-[#F2B8B5]">
            Fresh Picks
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#302923] dark:text-white md:text-3xl">
            Featured Menu Items
          </h2>
          <p className="mt-1 text-sm text-[#554D46] dark:text-[#b8ada5]">
            Approved and active pizzas crafted by our trusted local vendors.
          </p>
        </div>

        <Link
          href="/BrowseMenu"
          className="inline-flex items-center gap-2 rounded-full border border-[#E8DED4] bg-white px-5 py-2.5 text-sm font-semibold text-[#A83B3B] shadow-sm transition hover:border-[#A83B3B] hover:bg-[#F9EDE7] dark:border-[#38302B] dark:bg-[#25201D] dark:hover:bg-[#3A2724]"
        >
          View All Menu
          <ArrowRight size={16} />
        </Link>
      </motion.div>

      {/* Featured Cards Grid */}
      {featuredMenus.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredMenus.map((item, index) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DED4] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A83B3B]/40 hover:shadow-xl dark:border-[#38302B] dark:bg-[#25201D]"
            >
              {/* Item Image */}
              <div className="relative h-56 w-full overflow-hidden bg-[#FCFAF5] dark:bg-[#171412]">
                <Image
                  src={item.image}
                  alt={item.itemName}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />

                <span className="absolute left-3 top-3 rounded-full bg-[#A83B3B] px-3 py-1 text-xs font-semibold text-white shadow-sm">
                  {item.category}
                </span>

                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#302923] shadow-sm">
                  <CheckCircle2 size={13} className="text-green-600" />
                  Approved
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                {/* Item Name & Price */}
                <div className="flex items-start justify-between gap-3">
                  <h3 className="line-clamp-1 text-lg font-bold text-[#332522] transition group-hover:text-[#A83B3B] dark:text-white">
                    {item.itemName}
                  </h3>

                  <span className="shrink-0 rounded-full bg-[#F9EDE7] px-3 py-1 text-sm font-extrabold text-[#A83B3B] dark:bg-[#3A2724] dark:text-[#FFD7C8]">
                    ${item.price}
                  </span>
                </div>

                {/* Short Description */}
                <p className="mt-2.5 line-clamp-2 text-sm leading-6 text-gray-500 dark:text-[#b8ada5]">
                  {item.description}
                </p>

                {/* Location */}
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#FCFAF5] px-3 py-2 text-sm text-[#554D46] dark:bg-[#171412] dark:text-[#b8ada5]">
                  <MapPin size={16} className="shrink-0 text-[#A83B3B]" />
                  <span className="truncate font-medium">{item.location}</span>
                </div>

                {/* Vendor Info & View Details Button */}
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E8DED4] pt-4 dark:border-[#38302B]">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#E8DED4] dark:border-[#38302B]">
                      {item.vendorImage ? (
                        <Image
                          src={item.vendorImage}
                          alt={item.vendorName || "Vendor"}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#FCFAF5] dark:bg-[#171412]">
                          <Pizza size={18} className="text-[#A83B3B]" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="text-[11px] text-gray-400">Prepared by</p>
                      <p className="truncate text-sm font-semibold text-[#332522] dark:text-white">
                        {item.vendorName || "PizzaHub Vendor"}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/BrowseMenu/${item._id}`}
                    className="flex shrink-0 items-center gap-1 rounded-xl bg-[#A83B3B] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#862D2D]"
                  >
                    View Details
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#E8DED4] bg-white px-6 py-16 text-center dark:border-[#38302B] dark:bg-[#25201D]">
          <Pizza size={32} className="mx-auto text-[#A83B3B]" />
          <h3 className="mt-3 text-lg font-semibold text-[#332522] dark:text-white">
            No Featured Items Available Yet
          </h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-[#b8ada5]">
            Approved menu items from active vendors will appear here.
          </p>
        </div>
      )}
    </section>
  );
};

export default FeaturedMenuSection;
