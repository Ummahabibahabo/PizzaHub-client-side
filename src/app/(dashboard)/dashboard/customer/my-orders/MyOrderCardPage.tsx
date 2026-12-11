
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
import ReviewOrderPage from "./ReviewOrderPage";

export const MyOrderCardPage = ({ order }: { order: Order }) => {
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#eeeae6] bg-white shadow-sm transition-all duration-300 hover:border-[#e5c5c1] hover:shadow-lg dark:border-[#38302B] dark:bg-[#28221e]">

      {/* Top Information */}
      <div className="overflow-x-auto p-3 sm:p-5">
        <div className="grid min-w-[850px] grid-cols-[1.3fr_1fr_1fr_130px] items-center gap-4">

          {/* Pizza Information */}
          <div className="flex min-w-0 items-center gap-3">
            <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#faf7f2] p-1">
              <img
                src={order.itemImage}
                alt={order.itemName}
                className="h-full w-full rounded-lg object-cover"
              />
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#c83e42]">
                Ordered Pizza
              </p>

              <h3 className="line-clamp-2 text-sm font-bold text-[#292524] dark:text-white">
                {order.itemName}
              </h3>

              <p className="mt-1 text-xs text-[#99918b] dark:text-[#b8ada5]">
                {order.category}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="text-base font-extrabold text-[#c83e42]">
                  ${order.totalPrice}
                </span>

                <span className="rounded-lg bg-[#f5f0eb] px-2 py-1 text-[10px] font-semibold text-[#77716b] dark:bg-[#403831] dark:text-[#d0c4ba]">
                  {order.quantity} Items
                </span>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div className="min-w-0 rounded-xl bg-[#faf7f2] p-3 dark:bg-[#302923]">
            <div className="mb-3 flex items-center gap-2">
              <UserRound size={15} className="text-[#c83e42]" />
              <h4 className="text-[11px] font-bold uppercase tracking-wide text-[#77716b] dark:text-[#d0c4ba]">
                Customer
              </h4>
            </div>

            <div className="flex min-w-0 items-center gap-2">
              <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
                <img
                  src={order.customerImage || "/default-avatar.png"}
                  alt={order.customerName}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#292524] dark:text-white">
                  {order.customerName}
                </p>

                <p className="mt-1 break-all text-[10px] text-[#99918b] dark:text-[#b8ada5]">
                  {order.customerEmail}
                </p>
              </div>
            </div>
          </div>

          {/* Vendor Information */}
          <div className="min-w-0 rounded-xl bg-[#faf7f2] p-3 dark:bg-[#302923]">
            <div className="mb-3 flex items-center gap-2">
              <Store size={15} className="text-[#c83e42]" />
              <h4 className="text-[11px] font-bold uppercase tracking-wide text-[#77716b] dark:text-[#d0c4ba]">
                Vendor
              </h4>
            </div>

            <div className="flex min-w-0 items-center gap-2">
              <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full">
                <img
                  src={order.vendorImage || "/default-avatar.png"}
                  alt={order.vendorName}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#292524] dark:text-white">
                  {order.vendorName}
                </p>

                <p className="mt-1 break-all text-[10px] text-[#99918b] dark:text-[#b8ada5]">
                  {order.vendorEmail}
                </p>
              </div>
            </div>
          </div>

          {/* Order Status */}
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[#eeeae6] px-2 py-4 dark:border-[#49413b]">
            <span className="text-xs font-semibold text-[#77716b] dark:text-[#d0c4ba]">
              Order Status
            </span>

            <span
              className={`rounded-full border px-3 py-1.5 text-[11px] font-bold ${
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
      </div>

      <div className="border-t border-[#eeeae6] dark:border-[#49413b]" />

      {/* Bottom Information */}
      <div className="overflow-x-auto p-3 sm:p-5">
        <div className="grid min-w-[850px] grid-cols-[1fr_1.3fr_1fr_220px] items-center gap-4">

          {/* Delivery Date */}
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] text-[#99918b] dark:text-[#b8ada5]">
              <CalendarDays size={13} className="text-[#c83e42]" />
              Delivery Date
            </p>

            <p className="text-xs font-semibold text-[#292524] dark:text-white">
              {order.deliveryDate}
            </p>
          </div>

          {/* Delivery Address */}
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] text-[#99918b] dark:text-[#b8ada5]">
              <MapPin size={13} className="text-[#c83e42]" />
              Delivery Address
            </p>

            <p className="break-words text-xs font-semibold text-[#292524] dark:text-white">
              {order.deliveryAddress}
            </p>
          </div>

          {/* Request Date */}
          <div className="min-w-0">
            <p className="mb-2 flex items-center gap-1.5 text-[10px] text-[#99918b] dark:text-[#b8ada5]">
              <Clock size={13} className="text-[#c83e42]" />
              Request Date
            </p>

            <p className="text-xs font-semibold text-[#292524] dark:text-white">
              {order.requestDate}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-2">
            <Link
              href={`/BrowseMenu/${order.itemId}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#e8e5e1] px-3 py-2.5 text-xs font-bold text-[#77716b] transition hover:border-[#c83e42] hover:bg-[#fff5f4] hover:text-[#c83e42] dark:border-[#49413b] dark:text-[#c9bdb4] dark:hover:bg-[#492323]"
            >
              <Eye size={15} />
              View Details
            </Link>

            {order.orderStatus === "Pending" && (
              <div className="flex-1">
                <DeleteMyOrderPage order={order} />
              </div>
            )}
          </div>
        </div>

        {/* Review Button */}
        {order.orderStatus === "Accepted" && (
          <div className="mt-4 min-w-[850px]">
            <ReviewOrderPage order={order} />
          </div>
        )}
      </div>
    </div>
  );
};
