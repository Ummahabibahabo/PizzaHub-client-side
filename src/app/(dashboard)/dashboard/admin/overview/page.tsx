import { MenuItem } from "@/app/type.ts";
import { adminTotalRegisterUsers } from "@/lib/actions/adminOverview";
import { getAllTransactions } from "@/lib/actions/adminTransaction";
import { adminBrowseMenu } from "@/lib/actions/browseMenu";

import {
  Users,
  Store,
  UserRound,
  Utensils,
  Clock3,
  CreditCard,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  LayoutDashboard,
} from "lucide-react";

const AdminOverviewPage = async () => {
  // Load all data
  const adminRegisterUsersData = await adminTotalRegisterUsers();
  const totalMenus = await adminBrowseMenu();
  const totalTransactions = await getAllTransactions();

  // User Statistics
  const totalUsers = adminRegisterUsersData.totalUsers;
  const totalVendors = adminRegisterUsersData.totalVendors;
  const totalCustomers = adminRegisterUsersData.totalCustomers;

  // Menu Statistics
  const totalMenuItems = totalMenus.length;

  const pendingMenuItems = totalMenus.filter(
    (menu: MenuItem) => menu.status?.toLowerCase() === "pending",
  ).length;

  const approvedMenuItems = totalMenus.filter(
    (menu: MenuItem) => menu.status?.toLowerCase() === "approved",
  ).length;

  const rejectedMenuItems = totalMenus.filter(
    (menu: MenuItem) => menu.status?.toLowerCase() === "rejected",
  ).length;

  // Transaction Statistics
  const totalTransactionCount = totalTransactions.data.length;

  // Statistics Cards
  const stats = [
    {
      title: "Total Registered Users",
      value: totalUsers,
      description: "People registered on your platform",
      icon: Users,
      bg: "bg-[#F5E5E2] dark:bg-red-950",
      color: "text-[#A83B3B] dark:text-red-300",
      accent: "bg-[#A83B3B]",
    },
    {
      title: "Total Vendors",
      value: totalVendors,
      description: "Food vendors managing their menus",
      icon: Store,
      bg: "bg-[#EDF2FA] dark:bg-blue-950",
      color: "text-[#45658E] dark:text-blue-300",
      accent: "bg-[#45658E]",
    },
    {
      title: "Total Customers",
      value: totalCustomers,
      description: "Customers using PizzaHub",
      icon: UserRound,
      bg: "bg-[#EDF7EF] dark:bg-green-950",
      color: "text-green-700 dark:text-green-300",
      accent: "bg-green-600",
    },
    {
      title: "Total Menu Items",
      value: totalMenuItems,
      description: "All menu items submitted by vendors",
      icon: Utensils,
      bg: "bg-[#F5E5E2] dark:bg-red-950",
      color: "text-[#A83B3B] dark:text-red-300",
      accent: "bg-[#A83B3B]",
    },
    {
      title: "Pending Menu Items",
      value: pendingMenuItems,
      description: "Items waiting for your review",
      icon: Clock3,
      bg: "bg-[#FFF8EA] dark:bg-amber-950",
      color: "text-[#B17A20] dark:text-amber-300",
      accent: "bg-amber-500",
    },
    {
      title: "Approved Menu Items",
      value: approvedMenuItems,
      description: "Successfully approved menu items",
      icon: CheckCircle2,
      bg: "bg-[#EDF7EF] dark:bg-green-950",
      color: "text-green-700 dark:text-green-300",
      accent: "bg-green-600",
    },
    {
      title: "Rejected Menu Items",
      value: rejectedMenuItems,
      description: "Menu submissions that were rejected",
      icon: XCircle,
      bg: "bg-[#FCECEC] dark:bg-red-950",
      color: "text-red-700 dark:text-red-300",
      accent: "bg-red-600",
    },
    {
      title: "Total Transactions",
      value: totalTransactionCount,
      description: "All recorded payment transactions",
      icon: CreditCard,
      bg: "bg-[#EDF2FA] dark:bg-blue-950",
      color: "text-[#45658E] dark:text-blue-300",
      accent: "bg-[#45658E]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FCFAF5] px-4 py-8 dark:bg-[#171717] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-9 overflow-hidden rounded-3xl border border-[#E8DED4] bg-white dark:border-gray-700 dark:bg-[#242424]">
          <div className="relative px-6 py-8 sm:px-9 sm:py-10">
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-[#F5E5E2] opacity-70 dark:bg-red-950" />

            <div className="absolute -bottom-20 right-36 h-40 w-40 rounded-full bg-[#F8F0E8] opacity-70 dark:bg-gray-800" />

            <div className="relative z-10">
              <div className="mb-4 flex items-center gap-2 text-[#A83B3B] dark:text-red-400">
                <LayoutDashboard size={18} />

                <p className="text-xs font-bold uppercase tracking-[2px]">
                  Admin Dashboard
                </p>
              </div>

              <h1 className="text-2xl font-bold text-[#29211D] dark:text-white sm:text-3xl">
                Welcome to PizzaHub!
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#8B7D74] dark:text-gray-400">
                Here&apos;s an overview of your platform. Keep track of
                registered users, food vendors, menu submissions, and payment
                activities — all in one place.
              </p>

              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F5E5E2] px-4 py-2 text-xs font-semibold text-[#A83B3B] dark:bg-red-950 dark:text-red-300">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                Platform Overview
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Heading */}
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#29211D] dark:text-white">
            Platform Statistics
          </h2>

          <p className="mt-1 text-sm text-[#8B7D74] dark:text-gray-400">
            A quick look at your PizzaHub performance and activities.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group relative overflow-hidden rounded-2xl border border-[#E8DED4] bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-[#242424]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-[#8B7D74] dark:text-gray-400">
                      {stat.title}
                    </p>

                    <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#29211D] dark:text-white">
                      {stat.value}
                    </h2>
                  </div>

                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.bg} ${stat.color}`}
                  >
                    <Icon size={26} strokeWidth={1.8} />
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <p className="text-xs leading-5 text-[#9A8D84] dark:text-gray-500">
                    {stat.description}
                  </p>

                  <ArrowUpRight
                    size={18}
                    className="shrink-0 text-[#B8AAA0] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#A83B3B] dark:text-gray-500"
                  />
                </div>

                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 ${stat.accent} transition-all duration-300 group-hover:w-full`}
                />
              </div>
            );
          })}
        </div>

        {/* Admin Note */}
        <div className="mt-8 rounded-2xl border border-[#E8DED4] bg-[#F8F3EC] px-5 py-4 dark:border-gray-700 dark:bg-[#242424]">
          <p className="text-sm leading-6 text-[#75665D] dark:text-gray-400">
            <span className="font-semibold text-[#A83B3B] dark:text-red-400">
              Admin Note:
            </span>{" "}
            Review pending menu submissions regularly and monitor platform
            transactions to keep PizzaHub running smoothly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminOverviewPage;
