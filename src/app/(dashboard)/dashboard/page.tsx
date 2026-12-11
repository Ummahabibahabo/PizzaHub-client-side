"use client";

import { authClient } from "@/lib/auth-client";

import {
  FaPizzaSlice,
  FaUserCircle,
  FaStore,
  FaShieldAlt,
  FaUser,
  FaUtensils,
  FaClipboardList,
  FaCreditCard,
  FaArrowRight,
  FaChartPie,
} from "react-icons/fa";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const DashboardPage = () => {
  const { data: session } = authClient.useSession();

  const user = session?.user;

  const role = user?.role || "customer";

  const roleInfo = {
    admin: {
      title: "Administrator",
      description:
        "Manage users, monitor platform activities and keep PizzaHub running smoothly.",
      icon: FaShieldAlt,
      color: "bg-purple-50 text-purple-700",
      features: ["Manage Users", "Manage Menu Items", "Transactions"],
    },

    vendor: {
      title: "Food Vendor",
      description:
        "Manage your food items, handle customer orders and grow your food business with PizzaHub.",
      icon: FaStore,
      color: "bg-orange-50 text-orange-700",
      features: ["My Menu Items", "Customer Orders", "Subscription"],
    },

    customer: {
      title: "Customer",
      description:
        "Discover delicious food, explore menus and manage all your orders in one place.",
      icon: FaUser,
      color: "bg-blue-50 text-blue-700",
      features: ["Explore Menu", "My Orders", "My Profile"],
    },
  };

  const currentRole =
    roleInfo[role as keyof typeof roleInfo] || roleInfo.customer;

  const RoleIcon = currentRole.icon;

  return (
    <div className="space-y-7">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-[#A53A37] p-7 text-white md:p-10">
        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 flex items-center gap-2 text-sm text-red-100">
            <FaPizzaSlice />
            <span>PizzaHub Dashboard</span>
          </div>

          <h1 className="text-3xl font-extrabold md:text-4xl">
            Welcome Back, {user?.name?.split(" ")[0] || "User"}!
          </h1>

          <p className="mt-4 text-sm leading-7 text-red-100 md:text-base">
            Great to have you here! Manage your activities, explore your
            workspace and enjoy your PizzaHub experience.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-green-300" />
            Your account is ready
          </div>
        </div>

        <FaPizzaSlice className="absolute -right-6 -bottom-8 rotate-[-25deg] text-[190px] text-white/10 md:text-[240px]" />
      </div>

      {/* Account Information */}
      <div>
        <div className="mb-5">
          <h2 className="text-xl font-extrabold text-[#302923]">
            Account Information
          </h2>

          <p className="mt-1 text-sm text-[#82766C]">
            Your personal information and account details.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Profile Card */}
          <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-[#F1E5DC]">
                <AvatarImage src={user?.image || ""} />

                <AvatarFallback className="bg-[#F1E5DC] text-xl font-bold text-[#A53A37]">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <h3 className="truncate text-lg font-bold text-[#302923]">
                  {user?.name || "User"}
                </h3>

                <p className="truncate text-sm text-[#82766C]">{user?.email}</p>
              </div>
            </div>

            <div className="mt-6 space-y-4 border-t border-[#E8E2D8] pt-5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-[#82766C]">Full Name</span>
                <span className="text-sm font-semibold text-[#302923]">
                  {user?.name || "N/A"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-[#82766C]">Email</span>
                <span className="max-w-[65%] truncate text-sm font-semibold text-[#302923]">
                  {user?.email || "N/A"}
                </span>
              </div>
            </div>
          </div>

          {/* Role Card */}
          <div className="rounded-2xl border border-[#E8E2D8] bg-white p-6">
            <p className="text-sm font-semibold text-[#82766C]">Account Role</p>

            <div className="mt-5 flex items-center gap-4">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl ${currentRole.color}`}
              >
                <RoleIcon />
              </div>

              <div>
                <h3 className="text-xl font-extrabold capitalize text-[#302923]">
                  {role}
                </h3>

                <p className="mt-1 text-sm text-[#82766C]">
                  {currentRole.title}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-[#FCFAF5] p-4">
              <p className="text-sm leading-7 text-[#554D46]">
                {currentRole.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Your Workspace */}
      <div>
        <div className="mb-5">
          <h2 className="text-xl font-extrabold text-[#302923]">
            Your Workspace
          </h2>

          <p className="mt-1 text-sm text-[#82766C]">
            Explore the features available for your account.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {currentRole.features.map((feature, index) => {
            const icons = [FaUtensils, FaClipboardList, FaChartPie];
            const FeatureIcon = icons[index];

            return (
              <div
                key={feature}
                className="group rounded-2xl border border-[#E8E2D8] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A53A37]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8EDE8] text-xl text-[#A53A37]">
                    <FeatureIcon />
                  </div>

                  <FaArrowRight className="text-sm text-[#B9ADA3] transition-all group-hover:translate-x-1 group-hover:text-[#A53A37]" />
                </div>

                <h3 className="mt-5 font-bold text-[#302923]">{feature}</h3>

                <p className="mt-2 text-xs leading-6 text-[#82766C]">
                  Explore and manage your {feature.toLowerCase()}.
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="flex items-center gap-4 rounded-2xl border border-[#E8E2D8] bg-[#F8EDE8] p-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl text-[#A53A37]">
          <FaPizzaSlice />
        </div>

        <div>
          <h3 className="font-bold text-[#302923]">
            Made for the neighborhood.
          </h3>

          <p className="mt-1 text-xs leading-6 text-[#82766C]">
            Thank you for being a part of PizzaHub. Good food brings everyone
            together!
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
