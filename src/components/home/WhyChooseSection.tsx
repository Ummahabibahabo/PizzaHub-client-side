"use client";

import { motion } from "framer-motion";
import { Award, Clock, ShieldCheck, Utensils } from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Verified Local Vendors",
    description:
      "Every pizza item is reviewed and approved by our admin team before going live.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "Freshly Baked to Order",
    description:
      "Your pizza starts baking only after you order, so it arrives hot and crisp.",
    icon: Clock,
  },
  {
    number: "03",
    title: "Quality Ingredients",
    description:
      "Hand-stretched dough, real mozzarella cheese, and fresh local toppings.",
    icon: Award,
  },
  {
    number: "04",
    title: "Wide Menu Variety",
    description:
      "From classic favorites to gourmet pies, sides, and chilled beverages.",
    icon: Utensils,
  },
];

const WhyChooseSection = () => {
  return (
    <section className="py-12">
      <div className="rounded-3xl border border-[#E8DED4] bg-white px-6 py-12 shadow-sm dark:border-[#38302B] dark:bg-[#25201D] md:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center"
        >
          <span className="inline-block rounded-full bg-[#F9EDE7] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#A83B3B] dark:bg-[#3A2724] dark:text-[#F2B8B5]">
            Our Promise
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#302923] dark:text-white md:text-3xl">
            Why Choose PizzaHub?
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#554D46] dark:text-[#b8ada5]">
            We connect pizza lovers with trusted neighborhood kitchens for a
            warm, reliable, and delicious ordering experience.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="group rounded-2xl border border-[#E8DED4] bg-[#FCFAF5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A83B3B] hover:shadow-md dark:border-[#38302B] dark:bg-[#171412]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F9EDE7] text-[#A83B3B] transition group-hover:bg-[#A83B3B] group-hover:text-white dark:bg-[#3A2724]">
                    <IconComponent size={22} />
                  </div>

                  <span className="text-xl font-extrabold text-[#E8DED4] dark:text-[#38302B]">
                    {benefit.number}
                  </span>
                </div>

                <h3 className="mt-5 text-base font-bold text-[#302923] dark:text-white">
                  {benefit.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-[#b8ada5]">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
