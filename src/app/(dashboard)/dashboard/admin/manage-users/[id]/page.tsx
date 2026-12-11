import Image from "next/image";
import Link from "next/link";

import { getUserDetails } from "@/lib/actions/user";
import {
  ArrowLeft,
  CalendarDays,
  Mail,
  ShieldCheck,
  UserRound,
  Crown,
  Clock,
  BadgeCheck,
  Ban,
  Store,
} from "lucide-react";
import { User } from "@/app/type.ts";

const UserDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  const userData: User = await getUserDetails(id);

  const isAdmin = userData.role === "admin";
  const isVendor = userData.role === "vendor";
  const isPremium = userData.premium === true;
  const isBlocked = userData.isBlocked === true;

  return (
    <div className=" bg-[#FCFAF5] px-4 py-8 dark:bg-[#171717] sm:px-6 lg:px-8">
      <div>
        {/* Back Button */}
        <Link
          href="/dashboard/admin/manage-users"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[#A83B3B] transition hover:gap-3"
        >
          <ArrowLeft size={18} />
          Back to Manage Users
        </Link>

        {/* Page Heading */}
        <div className="mb-7">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
            User Details
          </h1>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            View complete information about this user account.
          </p>
        </div>

        {/* Profile Card */}
        <div className="overflow-hidden rounded-2xl border border-[#E8DED4] bg-white shadow-sm dark:border-gray-700 dark:bg-[#222222]">
          {/* Profile Header */}
          <div className="bg-[#A83B3B] px-6 py-8 sm:px-8">
            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-white/80 bg-white">
                <Image
                  src={userData.image || "/default-avatar.png"}
                  alt={userData.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-2xl font-bold text-white">
                  {userData.name}
                </h2>

                <p className="mt-1 text-sm text-white/80">{userData.email}</p>

                <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold capitalize text-white">
                    {userData.role}
                  </span>

                  {isAdmin ? (
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#A83B3B]">
                      Administrator
                    </span>
                  ) : (
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#A83B3B]">
                      {isPremium ? "Premium Account" : "Free Account"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="p-6 sm:p-8">
            <h3 className="mb-5 text-lg font-bold text-gray-900 dark:text-white">
              Account Information
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              {/* Full Name */}
              <div className="rounded-xl border border-[#E8DED4] bg-[#FCFAF5] p-4 dark:border-gray-700 dark:bg-[#303030]">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#F5E5E0] p-2 text-[#A83B3B] dark:bg-red-950">
                    <UserRound size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Full Name
                    </p>
                    <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                      {userData.name}
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-xl border border-[#E8DED4] bg-[#FCFAF5] p-4 dark:border-gray-700 dark:bg-[#303030]">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#F5E5E0] p-2 text-[#A83B3B] dark:bg-red-950">
                    <Mail size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Email Address
                    </p>
                    <p className="mt-1 break-all font-semibold text-gray-900 dark:text-white">
                      {userData.email}
                    </p>
                  </div>
                </div>
              </div>

              {/* User Role */}
              <div className="rounded-xl border border-[#E8DED4] bg-[#FCFAF5] p-4 dark:border-gray-700 dark:bg-[#303030]">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#F5E5E0] p-2 text-[#A83B3B] dark:bg-red-950">
                    <Store size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Account Role
                    </p>
                    <p className="mt-1 font-semibold capitalize text-gray-900 dark:text-white">
                      {userData.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Subscription */}
              {!isAdmin && (
                <div className="rounded-xl border border-[#E8DED4] bg-[#FCFAF5] p-4 dark:border-gray-700 dark:bg-[#303030]">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-[#F5E5E0] p-2 text-[#A83B3B] dark:bg-red-950">
                      <Crown size={19} />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Subscription
                      </p>
                      <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                        {isPremium ? "Premium" : "Free"}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Email Verification */}
              <div className="rounded-xl border border-[#E8DED4] bg-[#FCFAF5] p-4 dark:border-gray-700 dark:bg-[#303030]">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#F5E5E0] p-2 text-[#A83B3B] dark:bg-red-950">
                    <BadgeCheck size={19} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Email Verification
                    </p>
                    <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                      {userData.emailVerified ? "Verified" : "Not Verified"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Account Status */}
              <div className="rounded-xl border border-[#E8DED4] bg-[#FCFAF5] p-4 dark:border-gray-700 dark:bg-[#303030]">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-[#F5E5E0] p-2 text-[#A83B3B] dark:bg-red-950">
                    {isBlocked ? <Ban size={19} /> : <ShieldCheck size={19} />}
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Account Status
                    </p>
                    <p
                      className={`mt-1 font-semibold ${isBlocked ? "text-red-600" : "text-green-600"}`}
                    >
                      {isBlocked ? "Blocked" : "Active"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dates */}
            <h3 className="mb-5 mt-8 text-lg font-bold text-gray-900 dark:text-white">
              Account Activity
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E8DED4] p-4 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <CalendarDays className="text-[#A83B3B]" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Joined Date
                    </p>
                    <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                      {new Date(userData.createdAt).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        },
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#E8DED4] p-4 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <Clock className="text-[#A83B3B]" size={20} />
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Last Updated
                    </p>
                    <p className="mt-1 font-semibold text-gray-900 dark:text-white">
                      {new Date(userData.updatedAt).toLocaleDateString(
                        "en-GB",
                        {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        },
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* User ID */}
            <div className="mt-5 rounded-xl border border-[#E8DED4] bg-[#FCFAF5] p-4 dark:border-gray-700 dark:bg-[#303030]">
              <p className="text-xs text-gray-500 dark:text-gray-400">
                User ID
              </p>
              <p className="mt-2 break-all font-mono text-sm text-gray-700 dark:text-gray-300">
                {userData._id}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetailsPage;
