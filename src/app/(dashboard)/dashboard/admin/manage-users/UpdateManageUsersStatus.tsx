"use client";

import { User } from "@/app/type.ts";
import { useState } from "react";
import { updateUserBlockStatus } from "@/lib/actions/adminStatusUpdate";

const UpdateManageUsersStatus = ({ user }: { user: User }) => {
  const [isBlocked, setIsBlocked] = useState(user.isBlocked === true);

  const handleUpdateUserStatus = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const updateStatusData = Object.fromEntries(formData.entries());

    const newStatus = updateStatusData.Status === "blocked";

    const result = await updateUserBlockStatus(user, newStatus);

    console.log("updatestatusadmin User", result);

    if (result) {
      setIsBlocked(newStatus);
    }
  };

  return (
    <div>
      <form
        onSubmit={handleUpdateUserStatus}
        className="flex items-center gap-2"
      >
        <select
          name="Status"
          defaultValue={isBlocked ? "blocked" : "active"}
          className={`w-32 rounded-lg border px-3 py-2 text-sm font-semibold outline-none ${
            isBlocked
              ? "border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950 dark:text-red-300"
              : "border-green-200 bg-green-50 text-green-600 dark:border-green-900 dark:bg-green-950 dark:text-green-300"
          }`}
        >
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>

        <button
          type="submit"
          className="rounded-lg bg-[#A83B3B] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#8F3030]"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default UpdateManageUsersStatus;
