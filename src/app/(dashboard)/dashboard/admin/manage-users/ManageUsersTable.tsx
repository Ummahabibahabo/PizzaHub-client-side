"use client";

import { User } from "@/app/type.ts";
import { updateUserBlockStatus } from "@/lib/actions/adminStatusUpdate";
import {
  Search,
  Users,
  Eye,
  ChevronDown,
  ChevronUp,
  Ban,
  ShieldCheck,
  AlertTriangle,
  X,
} from "lucide-react";
import { useState } from "react";

type Props = {
  users: User[];
};

const ManageUsersTable = ({ users }: Props) => {
  const [allUsers, setAllUsers] = useState(users);
  const [searchText, setSearchText] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [loadingId, setLoadingId] = useState("");
  const [confirmUser, setConfirmUser] = useState<User | null>(null);

  // Search and Filter
  const filteredUsers = allUsers.filter((user) => {
    const searchMatch =
      user.name.toLowerCase().includes(searchText.toLowerCase()) ||
      user.email.toLowerCase().includes(searchText.toLowerCase());

    const roleMatch = roleFilter === "all" || user.role === roleFilter;

    return searchMatch && roleMatch;
  });

  // Role Badge Style
  const getRoleStyle = (role: string) => {
    if (role === "admin") {
      return "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300";
    }

    if (role === "vendor") {
      return "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300";
    }

    return "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300";
  };

  // Date Format
  const formatDate = (date: string) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div>
      {/* Search and Filter */}
      <div className="mb-6 flex flex-col gap-4 rounded-xl border border-[#E8DED4] bg-white p-4 dark:border-[#333] dark:bg-[#242424] md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-md">
          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full rounded-lg border border-[#E8DED4] bg-[#FCFAF5] py-3 pl-10 pr-4 text-sm text-[#29211D] outline-none focus:border-[#A83B3B] dark:border-[#444] dark:bg-[#171717] dark:text-white"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          className="rounded-lg border border-[#E8DED4] bg-[#FCFAF5] px-4 py-3 text-sm text-[#29211D] outline-none focus:border-[#A83B3B] dark:border-[#444] dark:bg-[#171717] dark:text-white"
        >
          <option value="all">All Roles</option>
          <option value="admin">Admin</option>
          <option value="vendor">Vendor</option>
          <option value="customer">Customer</option>
        </select>
      </div>

      {/* User Count */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[#6F625B] dark:text-gray-300">
          <Users size={19} />

          <span className="text-sm font-medium">
            Total Users: {filteredUsers.length}
          </span>
        </div>
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto rounded-xl border border-[#E8DED4] bg-white dark:border-[#333] dark:bg-[#242424]">
        <table className="w-full min-w-[1050px] text-left">
          <thead className="bg-[#F8F3ED] dark:bg-[#303030]">
            <tr className="text-sm text-[#6F625B] dark:text-gray-300">
              <th className="px-5 py-4 font-semibold">User</th>
              <th className="px-5 py-4 font-semibold">Role</th>
              <th className="px-5 py-4 font-semibold">Subscription</th>
              <th className="px-5 py-4 font-semibold">Join Date</th>
              <th className="px-5 py-4 text-center font-semibold">Details</th>
              <th className="px-5 py-4 text-center font-semibold">Status</th>
              <th className="px-5 py-4 text-center font-semibold">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  className="border-t border-[#E8DED4] dark:border-[#383838]"
                >
                  {/* User Information */}
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5E5E2] text-sm font-bold text-[#A83B3B] dark:bg-red-950 dark:text-red-300">
                        {user.name.charAt(0).toUpperCase()}

                        {user.image && (
                          <img
                            src={user.image}
                            alt={user.name}
                            className="absolute inset-0 h-full w-full object-cover"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                        )}
                      </div>

                      <div>
                        <p className="font-semibold text-[#29211D] dark:text-white">
                          {user.name}
                        </p>

                        <p className="mt-1 text-xs text-[#8B7D74] dark:text-gray-400">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Role */}
                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getRoleStyle(
                        user.role,
                      )}`}
                    >
                      {user.role}
                    </span>
                  </td>

                  {/* Subscription */}
                  <td className="px-5 py-4">
                    {user.role === "vendor" ? (
                      user.premium ? (
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                          Premium
                        </span>
                      ) : (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                          Free
                        </span>
                      )
                    ) : (
                      <span className="text-xs text-gray-400">N/A</span>
                    )}
                  </td>

                  {/* Join Date */}
                  <td className="px-5 py-4 text-sm text-[#6F625B] dark:text-gray-300">
                    {formatDate(user.createdAt)}
                  </td>

                  {/* Details Button */}
                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() =>
                        setSelectedUser(
                          selectedUser === user._id ? null : user._id,
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-[#F5E5E2] px-3 py-2 text-xs font-semibold text-[#A83B3B] transition hover:bg-[#EED5D0] dark:bg-red-950 dark:text-red-300"
                    >
                      <Eye size={15} />
                      Details
                      {selectedUser === user._id ? (
                        <ChevronUp size={15} />
                      ) : (
                        <ChevronDown size={15} />
                      )}
                    </button>
                  </td>

                  {/* Block / Unblock Button */}
                  <td className="px-5 py-4 text-center">
                    {user.role === "admin" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-600 dark:bg-purple-950 dark:text-purple-300">
                        <ShieldCheck size={15} />
                        Protected
                      </span>
                    ) : (
                      <button
                        onClick={() => setConfirmUser(user)}
                        disabled={loadingId === user._id}
                        className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:opacity-50 ${
                          user.isBlocked
                            ? "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-950 dark:text-green-300"
                            : "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-950 dark:text-red-300"
                        }`}
                      >
                        {user.isBlocked ? (
                          <>
                            <ShieldCheck size={15} />
                            Unblock
                          </>
                        ) : (
                          <>
                            <Ban size={15} />
                            Block
                          </>
                        )}
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={7}
                  className="px-5 py-12 text-center text-sm text-gray-500"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* User Details */}
      {selectedUser && (
        <div className="mt-5 rounded-xl border border-[#E8DED4] bg-white p-5 dark:border-[#333] dark:bg-[#242424]">
          {allUsers
            .filter((user) => user._id === selectedUser)
            .map((user) => (
              <div key={user._id}>
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#29211D] dark:text-white">
                    User Details
                  </h3>

                  <button
                    onClick={() => setSelectedUser(null)}
                    className="text-sm font-medium text-[#A83B3B] hover:underline"
                  >
                    Close
                  </button>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <p className="text-xs text-[#8B7D74] dark:text-gray-400">
                      Full Name
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#29211D] dark:text-white">
                      {user.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#8B7D74] dark:text-gray-400">
                      Email Address
                    </p>
                    <p className="mt-1 break-all text-sm font-semibold text-[#29211D] dark:text-white">
                      {user.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#8B7D74] dark:text-gray-400">
                      User ID
                    </p>
                    <p className="mt-1 break-all text-sm font-semibold text-[#29211D] dark:text-white">
                      {user._id}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#8B7D74] dark:text-gray-400">
                      Role
                    </p>
                    <p className="mt-1 text-sm font-semibold capitalize text-[#29211D] dark:text-white">
                      {user.role}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#8B7D74] dark:text-gray-400">
                      Account Created
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#29211D] dark:text-white">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#8B7D74] dark:text-gray-400">
                      Last Updated
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#29211D] dark:text-white">
                      {formatDate(user.updatedAt)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#8B7D74] dark:text-gray-400">
                      Account Status
                    </p>
                    <p
                      className={`mt-1 text-sm font-semibold ${
                        user.isBlocked ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {user.isBlocked ? "Blocked" : "Active"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
        </div>
      )}

      {/* Block / Unblock Confirmation Modal */}
      {confirmUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="relative w-full max-w-md rounded-2xl border border-[#E8DED4] bg-white p-6 shadow-xl dark:border-[#444] dark:bg-[#242424]">
            <button
              onClick={() => setConfirmUser(null)}
              disabled={loadingId !== ""}
              className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 dark:hover:text-white"
            >
              <X size={20} />
            </button>

            <div
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${
                confirmUser.isBlocked
                  ? "bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-300"
                  : "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-300"
              }`}
            >
              {confirmUser.isBlocked ? (
                <ShieldCheck size={24} />
              ) : (
                <AlertTriangle size={24} />
              )}
            </div>

            <h2 className="text-xl font-bold text-[#29211D] dark:text-white">
              {confirmUser.isBlocked ? "Unblock User?" : "Block User?"}
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#8B7D74] dark:text-gray-400">
              {confirmUser.isBlocked
                ? `Are you sure you want to unblock ${confirmUser.name}?`
                : `Are you sure you want to block ${confirmUser.name}? This user will not be able to access protected features.`}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setConfirmUser(null)}
                disabled={loadingId !== ""}
                className="rounded-lg border border-[#E8DED4] px-4 py-2.5 text-sm font-semibold text-[#6F625B] hover:bg-gray-50 dark:border-[#444] dark:text-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={handleUserBlockStatus}
                disabled={loadingId !== ""}
                className="rounded-lg bg-[#A83B3B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#8F3030] disabled:opacity-50"
              >
                {loadingId !== ""
                  ? "Please wait..."
                  : confirmUser.isBlocked
                    ? "Confirm Unblock"
                    : "Confirm Block"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsersTable;
