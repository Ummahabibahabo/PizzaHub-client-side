import { Order } from "@/app/type.ts";
import {
  CalendarDays,
  MapPin,
  Mail,
  Eye,
  Store,
  Clock,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import DeleteMyOrderPage from "./DeleteOrderPage";

export const MyOrderCardPage = ({ order }: { order: Order }) => {
  return (
    <div className="group rounded-2xl border border-[#eeeae6] bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e5c5c1] hover:shadow-md dark:border-[#38302B] dark:bg-[#28221e] dark:hover:border-[#70413d] md:p-5">
      {/* Pizza Information */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3">
          <div className="h-[82px] w-[100px] shrink-0 overflow-hidden rounded-xl bg-[#faf7f2] p-1 dark:bg-[#302923]">
            <img
              src={order.itemImage}
              alt={order.itemName}
              className="h-full w-full rounded-lg object-cover transition duration-300 group-hover:scale-105"
            />
          </div>

          <div className="min-w-0">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-[#c83e42]">
              Ordered Pizza
            </p>

            <h3 className="line-clamp-2 text-base font-bold text-[#292524] dark:text-white">
              {order.itemName}
            </h3>

            <p className="mt-1 text-xs text-[#99918b] dark:text-[#b8ada5]">
              {order.category}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#c83e42]">
                ${order.totalPrice}
              </span>

              <span className="rounded-md bg-[#f5f0eb] px-2 py-1 text-[11px] font-medium text-[#77716b] dark:bg-[#403831] dark:text-[#d0c4ba]">
                {order.quantity} Items
              </span>
            </div>
          </div>
        </div>

        {/* Order Status */}
        <div className="flex items-center gap-2 sm:flex-col sm:items-end">
          <p className="text-[11px] font-medium text-[#99918b] dark:text-[#b8ada5]">
            Order Status
          </p>

          <span
            className={`rounded-full border px-4 py-1.5 text-xs font-bold ${
              order.orderStatus === "Accepted"
                ? "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-400"
                : order.orderStatus === "Rejected"
                  ? "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400"
                  : order.orderStatus === "Pending"
                    ? "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-400"
                    : "border-gray-200 bg-gray-50 text-gray-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
            }`}
          >
            {order.orderStatus}
          </span>
        </div>
      </div>

      {/* Customer and Vendor Information */}
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {/* Customer Information */}
        <div className="rounded-xl border border-[#eeeae6] bg-[#faf7f2] p-4 dark:border-[#49413b] dark:bg-[#302923]">
          <div className="mb-3 flex items-center gap-2">
            <UserRound size={15} className="text-[#c83e42]" />

            <h4 className="text-xs font-bold text-[#77716b] dark:text-[#d0c4ba]">
              Customer Information
            </h4>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white dark:border-[#49413b]">
              <img
                src={order.customerImage}
                alt={order.customerName}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#292524] dark:text-white">
                {order.customerName}
              </p>

              <p className="mt-1 flex items-center gap-1 text-xs text-[#99918b] dark:text-[#b8ada5]">
                <Mail size={12} className="shrink-0" />
                <span className="break-all">{order.customerEmail}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Vendor Information */}
        <div className="rounded-xl border border-[#eeeae6] bg-[#faf7f2] p-4 dark:border-[#49413b] dark:bg-[#302923]">
          <div className="mb-3 flex items-center gap-2">
            <Store size={15} className="text-[#c83e42]" />

            <h4 className="text-xs font-bold text-[#77716b] dark:text-[#d0c4ba]">
              Vendor Information
            </h4>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white dark:border-[#49413b]">
              <img
                src={order.vendorImage || "/default-avatar.png"}
                alt={order.vendorName}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-[#292524] dark:text-white">
                {order.vendorName}
              </p>

              <p className="mt-1 flex items-center gap-1 text-xs text-[#99918b] dark:text-[#b8ada5]">
                <Mail size={12} className="shrink-0" />
                <span className="break-all">{order.vendorEmail}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Information */}
      <div className="mt-4 grid gap-3 rounded-xl bg-[#faf7f2] p-4 dark:bg-[#302923] sm:grid-cols-2">
        <div>
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-[#99918b] dark:text-[#b8ada5]">
            <CalendarDays size={14} className="text-[#c83e42]" />
            Delivery Date
          </p>

          <p className="text-sm font-semibold text-[#292524] dark:text-white">
            {order.deliveryDate}
          </p>
        </div>

        <div>
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-[#99918b] dark:text-[#b8ada5]">
            <MapPin size={14} className="text-[#c83e42]" />
            Delivery Address
          </p>

          <p className="text-sm font-semibold text-[#292524] dark:text-white">
            {order.deliveryAddress}
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-5 flex flex-col gap-4 border-t border-[#eeeae6] pt-4 dark:border-[#49413b] sm:flex-row sm:items-center sm:justify-between">
        {/* Request Date */}
        <div className="flex items-center gap-2">
          <Clock size={14} className="text-[#c83e42]" />

          <p className="text-xs text-[#99918b] dark:text-[#b8ada5]">
            Request Date:
            <span className="ml-1 font-semibold text-[#292524] dark:text-white">
              {order.requestDate}
            </span>
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <Link
            href={`/BrowseMenu/${order.itemId}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#e8e5e1] px-4 py-2.5 text-xs font-semibold text-[#77716b] transition hover:border-[#c83e42] hover:bg-[#fff5f4] hover:text-[#c83e42] dark:border-[#49413b] dark:text-[#c9bdb4] dark:hover:bg-[#492323]"
          >
            <Eye size={15} />
            View
          </Link>

          {order.orderStatus === "Pending" && (
            <DeleteMyOrderPage order={order} />
          )}
        </div>
      </div>
    </div>
  );
};
