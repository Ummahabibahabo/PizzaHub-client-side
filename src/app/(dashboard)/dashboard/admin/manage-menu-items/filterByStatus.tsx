"use client";

import { MenuItem } from "@/app/type.ts";
import { adminStatusUpdate } from "@/lib/actions/adminStatusUpdate";
import { ClipboardCheck } from "lucide-react";
import React from "react";
import { toast } from "react-toastify";

interface FilterByStatusProps {
  item: MenuItem;
  selectStatus: string;
  setSelectStatus: (value: string) => void;
}

const FilterByStatusPage = ({
  item,
  selectStatus,
  setSelectStatus,
}: FilterByStatusProps) => {
  const handleStatusChange = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const updateStatus = formData.get("status");

    if (
      updateStatus === "Pending" ||
      updateStatus === "Approved" ||
      updateStatus === "Rejected"
    ) {
      toast.success(`${item.itemName} successfully ${updateStatus}`);

      const data: MenuItem = {
        ...item,
        status: updateStatus,
      };

      const result = await adminStatusUpdate(data);

      console.log("Update admin menuitems status", result);
    }
  };

  return (
    <div className="mt-3 rounded-xl border border-[#E8DED4] p-3">
      <div className="mb-2 flex items-center gap-1.5">
        <ClipboardCheck size={15} className="text-[#A83B3B]" />
        <h3 className="text-xs font-bold text-[#332522]">Manage Status</h3>
      </div>

      <form onSubmit={handleStatusChange}>
        <select
          name="status"
          value={selectStatus}
          onChange={(e) => setSelectStatus(e.target.value)}
          className="w-full rounded-lg border border-[#E8DED4] bg-[#FCFAF5] px-3 py-2 text-xs font-semibold text-[#332522] outline-none focus:border-[#A83B3B]"
        >
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button
          type="submit"
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#A83B3B] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#872E2E]"
        >
          <ClipboardCheck size={14} />
          Update Status
        </button>
      </form>
    </div>
  );
};

export default FilterByStatusPage;
