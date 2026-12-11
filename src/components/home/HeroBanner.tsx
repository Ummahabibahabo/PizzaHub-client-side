"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Flame, Pizza, ShieldCheck, Truck } from "lucide-react";

const HeroBanner = () => {
  return (
    <section className="relative min-h-[500px] overflow-hidden rounded-3xl border border-[#E8DED4] shadow-lg dark:border-[#38302B] md:min-h-[550px]">
      {/* Background Pizza Image */}
      <Image
        src="/hero-pizza.jpg"
        alt="Hot and fresh artisan pizza"
        fill
        priority
        className="object-cover"
        sizes="(max-width: 1280px) 100vw, 1280px"
      />

      {/* Warm Espresso & Terracotta Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#231916]/95 via-[#2C1E1A]/80 to-[#231916]/40" />

      {/* Content Container */}
      <div className="relative z-10 flex min-h-[500px] flex-col justify-between gap-10 px-6 py-12 md:min-h-[550px] md:px-12 md:py-14 lg:flex-row lg:items-center">
        {/* Left Side: Headline, Description, CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#A83B3B]/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FFD7C8] backdrop-blur-sm">
            <Flame size={15} />
            Fresh From Local Wood-Fired Ovens
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.12]">
            Hot & Fresh Pizza{" "}
            <span className="text-[#FFD7C8]">Delivered to Your Door</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-[#E8DED5] sm:text-lg">
            Discover handcrafted pizzas made by verified local pizzerias near
            you. Crispy crust, melted mozzarella, and bold toppings baked fresh
            to order.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/BrowseMenu"
              className="inline-flex items-center gap-2 rounded-full bg-[#A83B3B] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#8E2E2E]"
            >
              Explore Pizza Menu
              <ArrowRight size={17} />
            </Link>

            <a
              href="#categories"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
            >
              Browse Categories
            </a>
          </div>

          {/* Quick Highlights */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <div>
              <p className="text-xl font-extrabold text-[#FFD7C8] sm:text-2xl">
                30 Min
              </p>
              <p className="mt-0.5 text-xs text-[#E8DED5]">Fast Delivery</p>
            </div>

            <div>
              <p className="text-xl font-extrabold text-[#FFD7C8] sm:text-2xl">
                100%
              </p>
              <p className="mt-0.5 text-xs text-[#E8DED5]">Approved Menus</p>
            </div>

            <div>
              <p className="text-xl font-extrabold text-[#FFD7C8] sm:text-2xl">
                6+
              </p>
              <p className="mt-0.5 text-xs text-[#E8DED5]">Pizza Categories</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Floating Feature Cards */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="hidden flex-col gap-4 lg:flex"
        >
          <div className="w-72 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-[#38302B] dark:bg-[#25201D]/95">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EDE7] text-[#A83B3B] dark:bg-[#3A2724]">
                <Pizza size={22} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#302923] dark:text-white">
                  Freshly Baked to Order
                </p>
                <p className="text-xs text-[#82766C] dark:text-[#b8ada5]">
                  Hot cheese & crisp crust every time
                </p>
              </div>
            </div>
          </div>

          <div className="w-72 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-[#38302B] dark:bg-[#25201D]/95">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EDE7] text-[#A83B3B] dark:bg-[#3A2724]">
                <Truck size={22} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#302923] dark:text-white">
                  Local Kitchens Near You
                </p>
                <p className="text-xs text-[#82766C] dark:text-[#b8ada5]">
                  Delivered straight to your doorstep
                </p>
              </div>
            </div>
          </div>

          <div className="w-72 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-[#38302B] dark:bg-[#25201D]/95">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F9EDE7] text-[#A83B3B] dark:bg-[#3A2724]">
                <ShieldCheck size={22} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#302923] dark:text-white">
                  Verified & Approved
                </p>
                <p className="text-xs text-[#82766C] dark:text-[#b8ada5]">
                  Quality checked by PizzaHub team
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroBanner;
