"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search, ShoppingBag, Truck } from "lucide-react";

const steps = [
  {
    stepNumber: "01",
    title: "Browse & Choose",
    description:
      "Search by pizza name, category, or city location to find the perfect meal.",
    icon: Search,
  },
  {
    stepNumber: "02",
    title: "Place Your Order",
    description:
      "View full details, check vendor info, and submit your delivery address easily.",
    icon: ShoppingBag,
  },
  {
    stepNumber: "03",
    title: "Hot Doorstep Delivery",
    description:
      "Your local pizzeria prepares your order fresh and delivers it hot to your door.",
    icon: Truck,
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-12">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 text-center"
      >
        <span className="inline-block rounded-full bg-[#F9EDE7] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#A83B3B] dark:bg-[#3A2724] dark:text-[#F2B8B5]">
          Simple Process
        </span>
        <h2 className="mt-2 text-2xl font-extrabold text-[#302923] dark:text-white md:text-3xl">
          How PizzaHub Works
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#554D46] dark:text-[#b8ada5]">
          Ordering your favorite local pizza takes only three simple steps.
        </p>
      </motion.div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {steps.map((item, index) => {
          const IconComponent = item.icon;

          return (
            <motion.div
              key={item.stepNumber}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-2xl border border-[#E8DED4] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#A83B3B]/40 hover:shadow-md dark:border-[#38302B] dark:bg-[#25201D]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A83B3B] text-white shadow-sm">
                  <IconComponent size={22} />
                </div>

                <span className="rounded-full bg-[#F9EDE7] px-3 py-1 text-xs font-bold text-[#A83B3B] dark:bg-[#3A2724] dark:text-[#FFD7C8]">
                  Step {item.stepNumber}
                </span>
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#302923] dark:text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-[#b8ada5]">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom Call-to-Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="relative mt-10 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-3xl bg-gradient-to-r from-[#A83B3B] to-[#862D2D] px-6 py-9 text-white shadow-md sm:flex-row md:px-10"
      >
        <div>
          <h3 className="text-xl font-extrabold md:text-2xl">
            Craving a hot slice right now?
          </h3>
          <p className="mt-1 text-sm text-[#F3D7CE]">
            Browse all approved pizzas from active local vendors near you.
          </p>
        </div>

        <Link
          href="/BrowseMenu"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#A83B3B] shadow-sm transition hover:bg-[#F9EDE7]"
        >
          Explore Pizza Menu
          <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>
  );
};

export default HowItWorksSection;
