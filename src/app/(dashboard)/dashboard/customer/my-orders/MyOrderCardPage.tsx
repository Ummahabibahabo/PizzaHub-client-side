import { Order } from "@/app/type.ts";
import {
  CalendarDays,
  MapPin,
  Mail,
  MessageSquare,
  Eye,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import DeleteMyOrderPage from "./DeleteOrderPage";

export const MyOrderCardPage = ({ order }: { order: Order }) => {
  return (
    <div className="group rounded-2xl border border-[#eeeae6] bg-white px-4 py-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e5c5c1] hover:shadow-md dark:border-[#38302B] dark:bg-[#28221e] dark:hover:border-[#70413d] md:px-5">
      {/* Main Row */}
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:gap-5">
        {/* Customer Information */}
        <div className="flex items-center gap-3 xl:w-[190px] xl:shrink-0">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#eeeae6] bg-[#faf7f2] dark:border-[#49413b]">
            <img
              src={order.customerImage}
              alt={order.customerName}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold text-[#292524] dark:text-white">
              {order.customerName}
            </h3>

            <p className="mt-1 flex items-center gap-1 text-xs text-[#99918b] dark:text-[#b8ada5]">
              <Mail size={12} className="shrink-0" />
              <span className="truncate">{order.customerEmail}</span>
            </p>

            <p className="mt-1 text-[11px] font-medium text-[#c83e42]">
              Customer
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="hidden h-16 w-px bg-[#eeeae6] dark:bg-[#49413b] xl:block" />

        {/* Pizza Information */}
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="h-[76px] w-[90px] shrink-0 overflow-hidden rounded-xl border border-[#eeeae6] bg-[#faf7f2] p-1 dark:border-[#49413b] dark:bg-[#302923]">
            <img
              src={order.itemImage}
              alt={order.itemName}
              className="h-full w-full rounded-lg object-cover transition duration-300 group-hover:scale-105"
            />
          </div>

          <div className="min-w-0">
            <h3 className="line-clamp-2 text-sm font-bold text-[#292524] dark:text-white">
              {order.itemName}
            </h3>

            <p className="mt-1 text-xs text-[#99918b] dark:text-[#b8ada5]">
              {order.category}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#c83e42]">
                ৳{order.totalPrice}
              </span>

              <span className="rounded-md bg-[#f5f0eb] px-2 py-1 text-[11px] font-medium text-[#77716b] dark:bg-[#403831] dark:text-[#d0c4ba]">
                {order.quantity} Items
              </span>
            </div>
          </div>
        </div>

        {/* Delivery Information */}
        <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#faf7f2] p-3 dark:bg-[#302923] xl:w-[220px] xl:shrink-0 xl:grid-cols-1">
          <div>
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-[#99918b] dark:text-[#b8ada5]">
              <CalendarDays size={13} />
              Delivery Date
            </p>

            <p className="text-xs font-semibold text-[#292524] dark:text-white">
              {order.deliveryDate}
            </p>
          </div>

          <div>
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-medium text-[#99918b] dark:text-[#b8ada5]">
              <MapPin size={13} />
              Delivery Address
            </p>

            <p className="line-clamp-2 text-xs font-semibold text-[#292524] dark:text-white">
              {order.deliveryAddress}
            </p>
          </div>
        </div>

        {/* Status and Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 xl:w-[190px] xl:shrink-0 xl:flex-col xl:items-stretch">
          {/* Existing Order Status */}
          <div className="flex justify-center">
            <span className="rounded-full border border-[#f0dfbd] bg-[#fff5df] px-4 py-1.5 text-xs font-bold text-[#b58a36] dark:border-[#66502a] dark:bg-[#49391e] dark:text-[#f2c66e]">
              {order.orderStatus}
            </span>
          </div>

          {/* View and Cancel Buttons */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Link
                href={`/BrowseMenu/${order.itemId}`}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#e8e5e1] px-3 py-2.5 text-xs font-semibold text-[#77716b] transition hover:border-[#c83e42] hover:bg-[#fff5f4] hover:text-[#c83e42] dark:border-[#49413b] dark:text-[#c9bdb4] dark:hover:bg-[#492323]"
              >
                <Eye size={15} />
                View
              </Link>

              <DeleteMyOrderPage order={order} />
            </div>
          </div>
        </div>
      </div>

      {/* Customer Message */}
      <div className="mt-5 flex items-start gap-2 rounded-lg bg-[#faf7f2] px-3 py-3 dark:bg-[#302923]">
        <MessageSquare size={14} className="mt-0.5 shrink-0 text-[#c83e42]" />

        <p className="text-xs leading-relaxed text-[#99918b] dark:text-[#b8ada5]">
          <span className="font-semibold text-[#77716b] dark:text-[#d0c4ba]">
            Customer Message:{" "}
          </span>
        </p>
      </div>
    </div>
  );
};
