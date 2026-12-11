"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CalendarDays,
  Mail,
  ShieldCheck,
  Store,
  UserRound,
  Users,
  Search,
  X,
  Eye,
} from "lucide-react";
import { User } from "@/app/type.ts";
import UpdateManageUsersStatus from "./UpdateManageUsersStatus";
import Link from "next/link";

const ManageUsersTable = ({ allUsers }: { allUsers: User[] }) => {
  const [searchText, setSearchText] = useState("");
  const [selectedRole, setSelectedRole] = useState("all");

  // Search and Filter
  const filteredUsers = allUsers.filter((user) => {
    const searchMatch =
      user.name.toLowerCase().includes(searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(searchText.toLowerCase());

    const roleMatch = selectedRole === "all" || user.role === selectedRole;

    return searchMatch && roleMatch;
  });

  return (
    <div className="space-y-6">
      {/* User Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-[#EFE5DC] bg-white p-5 dark:border-gray-700 dark:bg-[#222222]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Users
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#29211D] dark:text-white">
                {allUsers.length}
              </h2>
            </div>
            <div className="rounded-xl bg-[#F9EDE7] p-3 text-[#A83B3B]">
              <Users size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#EFE5DC] bg-white p-5 dark:border-gray-700 dark:bg-[#222222]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Vendors
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#29211D] dark:text-white">
                {allUsers.filter((user) => user.role === "vendor").length}
              </h2>
            </div>
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-950">
              <Store size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#EFE5DC] bg-white p-5 dark:border-gray-700 dark:bg-[#222222]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Customers
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#29211D] dark:text-white">
                {allUsers.filter((user) => user.role === "customer").length}
              </h2>
            </div>
            <div className="rounded-xl bg-green-50 p-3 text-green-600 dark:bg-green-950">
              <UserRound size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="overflow-hidden rounded-2xl border border-[#EFE5DC] bg-white shadow-sm dark:border-gray-700 dark:bg-[#222222]">
        <div className="border-b border-[#EFE5DC] px-5 py-5 dark:border-gray-700">
          <h2 className="text-lg font-bold text-[#29211D] dark:text-white">
            All Registered Users
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            View and manage all registered PizzaHub users.
          </p>
        </div>

        {/* Search and Role Filter */}
        <div className="flex flex-col gap-4 border-b border-[#EFE5DC] p-5 dark:border-gray-700 sm:flex-row">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full rounded-xl border border-[#E8DED4] bg-[#FCFAF5] py-3 pl-11 pr-10 text-sm text-gray-700 outline-none transition focus:border-[#A83B3B] dark:border-gray-600 dark:bg-[#303030] dark:text-white"
            />

            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#A83B3B]"
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {/* Role Filter */}
          <div className="sm:w-52">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full rounded-xl border border-[#E8DED4] bg-[#FCFAF5] px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-[#A83B3B] dark:border-gray-600 dark:bg-[#303030] dark:text-white"
            >
              <option value="all">All Roles</option>
              <option value="admin">Admin</option>
              <option value="vendor">Vendor</option>
              <option value="customer">Customer</option>
            </select>
          </div>
        </div>

        {/* Result Count */}
        <div className="px-5 py-3">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing{" "}
            <span className="font-semibold text-[#A83B3B]">
              {filteredUsers.length}
            </span>{" "}
            of {allUsers.length} users
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-[#FCFAF5] dark:bg-[#303030]">
              <tr className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-300">
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Account Type</th>
                <th className="px-6 py-4 font-semibold">Joined Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#EFE5DC] dark:divide-gray-700">
              {filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  className="transition hover:bg-[#FCFAF5] dark:hover:bg-[#303030]"
                >
                  {/* User Information */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#F9EDE7]">
                        <Image
                          src={user.image || "/default-avatar.png"}
                          alt={user.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <p className="font-semibold text-[#29211D] dark:text-white">
                          {user.name}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                          <Mail size={12} />
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                        user.role === "admin"
                          ? "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
                          : user.role === "vendor"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                            : "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300"
                      }`}
                    >
                      {user.role === "admin" && <ShieldCheck size={13} />}
                      {user.role === "vendor" && <Store size={13} />}
                      {user.role === "customer" && <UserRound size={13} />}
                      {user.role}
                    </span>
                  </td>

                  {/* Account Type */}
                  <td className="px-6 py-4">
                    {user.role === "vendor" ? (
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          user.premium
                            ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300"
                            : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {user.premium ? "Premium" : "Free"}
                      </span>
                    ) : (
                      <span className="text-sm text-gray-400">—</span>
                    )}
                  </td>

                  {/* Joined Date */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <CalendarDays size={15} className="text-[#A83B3B]" />
                      {user.createdAt
                        ? new Date(user.createdAt).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "N/A"}
                    </div>
                  </td>

                  {/* Account Status */}
                  <td className="px-6 py-4">
                    {user.role === "admin" ? (
                      <span className="rounded-full bg-purple-100 px-3 py-2 text-xs font-semibold text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                        Protected
                      </span>
                    ) : (
                      <UpdateManageUsersStatus
                        user={user}
                      ></UpdateManageUsersStatus>
                    )}
                  </td>
                  {/* Action */}
                  <td className="px-6 py-4">
                    <Link
                      href={`/dashboard/admin/manage-users/${user._id}`}
                      type="button"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E8DED4] bg-[#FCFAF5] px-4 py-2 text-xs font-semibold text-[#A83B3B] transition hover:bg-[#F9EDE7] dark:border-gray-600 dark:bg-[#303030] dark:text-red-400 dark:hover:bg-gray-700"
                    >
                      <Eye size={15} />
                      View
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-sm text-gray-500 dark:text-gray-400"
                  >
                    No users found. Try another search or role.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-[#EFE5DC] px-6 py-4 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Showing {filteredUsers.length} registered users
          </p>
        </div>
      </div>
    </div>
  );
};

export default ManageUsersTable;
