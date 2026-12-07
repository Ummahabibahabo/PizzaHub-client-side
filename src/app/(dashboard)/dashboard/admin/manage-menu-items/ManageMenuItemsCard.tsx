"use client";

import Image from "next/image";
import {
  MapPin,
  Pizza,
  Trash2,
  Eye,
  ClipboardCheck,
  UserRound,
  CalendarDays,
} from "lucide-react";
import { MenuItem } from "@/app/type.ts";

const ManageMenuItemsCard = ({ item }: { item: MenuItem }) => {
  const statusStyle =
    item.status === "Approved"
      ? "bg-green-50 text-green-700 border-green-200"
      : item.status === "Rejected"
        ? "bg-red-50 text-red-700 border-red-200"
        : "bg-amber-50 text-amber-700 border-amber-200";

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8DED4] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Image */}
      <div className="relative h-44 w-full overflow-hidden bg-[#FCFAF5]">
        <Image
          src={item.image}
          alt={item.itemName}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        <span className="absolute left-3 top-3 rounded-full bg-[#A83B3B] px-3 py-1 text-[11px] font-semibold text-white">
          {item.category}
        </span>

        <span
          className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-[11px] font-bold ${statusStyle}`}
        >
          {item.status}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        {/* Name and Price */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h2 className="line-clamp-1 text-base font-bold text-[#332522] group-hover:text-[#A83B3B]">
              {item.itemName}
            </h2>

            <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
              <MapPin size={13} className="shrink-0 text-[#A83B3B]" />
              <span className="truncate">{item.location}</span>
            </p>
          </div>

          <p className="shrink-0 text-lg font-bold text-[#A83B3B]">
            ৳{item.price}
          </p>
        </div>

        {/* Description */}
        <p className="mt-3 line-clamp-2 min-h-10 text-xs leading-5 text-gray-500">
          {item.description}
        </p>

        {/* Vendor */}
        <div className="mt-3 flex items-center gap-2.5 rounded-xl bg-[#FCFAF5] p-2.5">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E8DED4] bg-white">
            {item.vendorImage ? (
              <Image
                src={item.vendorImage}
                alt={item.vendorName || "Vendor"}
                fill
                className="object-cover"
                sizes="36px"
              />
            ) : (
              <UserRound size={17} className="text-[#A83B3B]" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[10px] text-gray-400">Submitted By</p>
            <p className="truncate text-xs font-bold text-[#332522]">
              {item.vendorName || "Unknown Vendor"}
            </p>
            <p className="truncate text-[10px] text-gray-500">
              {item.vendorEmail}
            </p>
          </div>

          <Pizza size={18} className="shrink-0 text-[#A83B3B]" />
        </div>

        {/* Date */}
        <div className="mt-3 flex items-center gap-1.5 text-[11px] text-gray-500">
          <CalendarDays size={13} className="text-[#A83B3B]" />
          Submitted:
          <span className="font-medium text-[#332522]">
            {item.createdAt
              ? new Date(item.createdAt).toLocaleDateString("en-GB")
              : "N/A"}
          </span>
        </div>

        {/* Status */}
        <div className="mt-3 rounded-xl border border-[#E8DED4] p-3">
          <div className="mb-2 flex items-center gap-1.5">
            <ClipboardCheck size={15} className="text-[#A83B3B]" />
            <h3 className="text-xs font-bold text-[#332522]">Manage Status</h3>
          </div>

          <select
            defaultValue={item.status}
            className="w-full rounded-lg border border-[#E8DED4] bg-[#FCFAF5] px-3 py-2 text-xs font-semibold text-[#332522] outline-none focus:border-[#A83B3B]"
          >
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <button
            type="button"
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-[#A83B3B] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#872E2E]"
          >
            <ClipboardCheck size={14} />
            Update Status
          </button>
        </div>

        {/* Actions */}
        <div className="mt-auto flex gap-2 pt-3">
          <button
            type="button"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E8DED4] bg-[#FCFAF5] py-2.5 text-xs font-semibold text-[#332522] transition hover:border-[#A83B3B] hover:text-[#A83B3B]"
          >
            <Eye size={15} />
            View Details
          </button>

          <button
            type="button"
            title="Delete Item"
            className="flex items-center justify-center rounded-lg border border-red-200 bg-red-50 px-3 text-red-600 transition hover:bg-red-100"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ManageMenuItemsCard;
