import {
  vendorMenuItemsPage,
  vendorOrderPage,
} from "@/lib/actions/vendorOrder";
import { getUserPremiumById } from "@/lib/actions/user";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";
import {
  Utensils,
  CheckCircle2,
  Clock3,
  ShoppingBag,
  Crown,
  ArrowRight,
} from "lucide-react";
import { MenuItem, Order } from "@/app/type.ts";

const VendorOverviewPage = async () => {
  const vendorsTotalMenus = await vendorMenuItemsPage();

  const vendorsTotalOrderMenus = await vendorOrderPage();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user?.id;

  const premiumResult = userId ? await getUserPremiumById(userId) : null;

  // Menu Items Count
  const totalMenuItems = vendorsTotalMenus?.length || 0;

  const activeMenuItems =
    vendorsTotalMenus?.filter(
      (menu: MenuItem) => menu.status?.toLowerCase() === "approved",
    ).length || 0;

  // Customer Orders Count
  const pendingOrders =
    vendorsTotalOrderMenus?.filter(
      (order: Order) => order.orderStatus?.toLowerCase() === "pending",
    ).length || 0;

  const acceptedOrders =
    vendorsTotalOrderMenus?.filter(
      (order: Order) => order.orderStatus?.toLowerCase() === "accepted",
    ).length || 0;

  // Subscription
  const isPremium = premiumResult?.premium === true;

  const stats = [
    {
      title: "Total Menu Items",
      value: totalMenuItems,
      description: "All submitted menu items",
      icon: Utensils,
      bg: "bg-[#F5E5E2] dark:bg-red-950",
      color: "text-[#A83B3B] dark:text-red-300",
    },
    {
      title: "Active Menu Items",
      value: activeMenuItems,
      description: "Approved menu items",
      icon: CheckCircle2,
      bg: "bg-[#EDF7EF] dark:bg-green-950",
      color: "text-green-700 dark:text-green-300",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      description: "Waiting for your response",
      icon: Clock3,
      bg: "bg-[#FFF8EA] dark:bg-amber-950",
      color: "text-[#B17A20] dark:text-amber-300",
    },
    {
      title: "Accepted Orders",
      value: acceptedOrders,
      description: "Successfully accepted orders",
      icon: ShoppingBag,
      bg: "bg-[#EDF2FA] dark:bg-blue-950",
      color: "text-[#45658E] dark:text-blue-300",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FCFAF5] px-4 py-8 dark:bg-[#171717] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-9">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#A83B3B] dark:text-red-400">
            Vendor Dashboard
          </p>

          <h1 className="text-2xl font-bold text-[#29211D] dark:text-white sm:text-3xl">
            Overview
          </h1>

          <p className="mt-2 text-sm text-[#8B7D74] dark:text-gray-400">
            Track your menu items, customer orders and subscription.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-[#E8DED4] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md dark:border-gray-700 dark:bg-[#242424] dark:hover:bg-[#2A2A2A]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#8B7D74] dark:text-gray-400">
                      {stat.title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-[#29211D] dark:text-white">
                      {stat.value}
                    </h2>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
                  >
                    <Icon size={24} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-[#9A8D84] dark:text-gray-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Subscription Plan */}
        <div className="mt-8 rounded-2xl border border-[#E8DED4] bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#242424] sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F5E5E2] text-[#A83B3B] dark:bg-red-950 dark:text-red-300">
                <Crown size={28} />
              </div>

              <div>
                <p className="text-sm text-[#8B7D74] dark:text-gray-400">
                  Current Subscription Plan
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-bold text-[#29211D] dark:text-white">
                    {isPremium ? "Premium Plan" : "Free Plan"}
                  </h2>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      isPremium
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                        : "bg-[#F5E5E2] text-[#A83B3B] dark:bg-red-950 dark:text-red-300"
                    }`}
                  >
                    {isPremium ? "PREMIUM" : "FREE"}
                  </span>
                </div>

                <p className="mt-2 text-sm text-[#8B7D74] dark:text-gray-400">
                  {isPremium
                    ? "Enjoy unlimited menu items and premium benefits."
                    : "You can add up to 3 active menu items."}
                </p>
              </div>
            </div>

            <Link
              href="/dashboard/vendor/subscription"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#A83B3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#872D2D]"
            >
              Manage Subscription
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorOverviewPage;
