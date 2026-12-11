"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaPizzaSlice } from "react-icons/fa";

const FooterSection = () => {
  const pathname = usePathname();

  // Hide public footer inside dashboard pages
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  return (
    <footer className="mt-12 border-t border-[#E8E2D8] bg-white text-[#554D46] transition-colors duration-300 dark:border-[#38302B] dark:bg-[#171412] dark:text-[#b8ada5]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo and Short Description */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="rounded-xl bg-[#A53A37] p-3 text-white shadow-sm">
                <FaPizzaSlice size={20} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold leading-none text-[#302923] dark:text-white">
                  pizza
                </h2>
                <h2 className="text-xl font-extrabold leading-none text-[#A53A37]">
                  hub
                </h2>
                <p className="mt-1 text-[10px] tracking-[2px] text-[#82766C] dark:text-[#b8ada5]">
                  LOCAL PIZZA. BIG LOVE.
                </p>
              </div>
            </Link>

            <p className="mt-4 text-sm leading-6 text-[#554D46] dark:text-[#b8ada5]">
              Connecting pizza lovers with trusted neighborhood kitchens for
              hot, freshly baked pizzas delivered straight to your door.
            </p>
          </div>

          {/* Important Navigation Links */}
          <div>
            <h3 className="text-base font-bold text-[#302923] dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="transition hover:text-[#A53A37] dark:hover:text-[#F29C96]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/BrowseMenu"
                  className="transition hover:text-[#A53A37] dark:hover:text-[#F29C96]"
                >
                  Browse Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/#featured"
                  className="transition hover:text-[#A53A37] dark:hover:text-[#F29C96]"
                >
                  Featured Pizzas
                </Link>
              </li>
              <li>
                <Link
                  href="/#categories"
                  className="transition hover:text-[#A53A37] dark:hover:text-[#F29C96]"
                >
                  Pizza Categories
                </Link>
              </li>
              <li>
                <Link
                  href="/signIn"
                  className="transition hover:text-[#A53A37] dark:hover:text-[#F29C96]"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  href="/signUp"
                  className="transition hover:text-[#A53A37] dark:hover:text-[#F29C96]"
                >
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-base font-bold text-[#302923] dark:text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-[#A53A37]" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-[#A53A37]" />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-[#A53A37]" />
                <span>support@pizzahub.com</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock size={16} className="shrink-0 text-[#A53A37]" />
                <span>Daily: 10:00 AM – 11:30 PM</span>
              </li>
            </ul>
          </div>

          {/* Social Media Links */}
          <div>
            <h3 className="text-base font-bold text-[#302923] dark:text-white">
              Follow Us
            </h3>
            <p className="mt-4 text-sm leading-6 text-[#554D46] dark:text-[#b8ada5]">
              Stay connected with us for fresh menu updates and special local
              deals.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://www.facebook.com/umma.habiba.615977"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PizzaHub Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8DED4] bg-[#F9EDE7] text-[#A53A37] transition hover:border-[#A53A37] hover:bg-[#A53A37] hover:text-white dark:border-[#38302B] dark:bg-[#25201D] dark:text-[#F29C96] dark:hover:bg-[#A53A37] dark:hover:text-white"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="https://www.linkedin.com/in/ummahabibahabo/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PizzaHub LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8DED4] bg-[#F9EDE7] text-[#A53A37] transition hover:border-[#A53A37] hover:bg-[#A53A37] hover:text-white dark:border-[#38302B] dark:bg-[#25201D] dark:text-[#F29C96] dark:hover:bg-[#A53A37] dark:hover:text-white"
              >
                <FaLinkedinIn size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Information */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E8E2D8] pt-6 text-xs text-[#82766C] dark:border-[#38302B] dark:text-[#b8ada5] sm:flex-row">
          <p>© 2026 PizzaHub. All rights reserved.</p>
          <p>Hot & Fresh Local Pizza Delivered With Care.</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
