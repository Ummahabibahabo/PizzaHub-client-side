"use client";

import { Order } from "@/app/type.ts";
import { vendorOrderStatus } from "@/lib/actions/vendorOrderStatus";
import {
  ArrowRight,
  CalendarDays,
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  ShoppingBag,
  UserRound,
  XCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "react-toastify";

export const CustomerOrderCardPage = ({ order }: { order: Order }) => {
  const router = useRouter();

  const [orderStatus, setOrderStatus] = useState(order.orderStatus);
  const [loading, setLoading] = useState(false);

  const handleChange = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const selectedStatus = formData.get("orderStatus");

    if (selectedStatus !== "Accepted" && selectedStatus !== "Rejected") {
      toast.error("Please select a valid status!");
      return;
    }

    setLoading(true);

    const data: Order = {
      ...order,
      orderStatus: selectedStatus,
    };

    const result = await vendorOrderStatus(data);

    console.log("Vendor status update:", result);

    if (result.modifiedCount > 0) {
      setOrderStatus(selectedStatus);

      toast.success(`${order.itemName} successfully updated.`);

      router.refresh();
    } else {
      toast.error("Order status could not be updated!");
    }

    setLoading(false);
  };

  return (
    <div
      key={order._id}
      className="overflow-hidden rounded-2xl border border-[#E8DED4] bg-white shadow-sm transition hover:shadow-md dark:border-[#49413B] dark:bg-[#241F1B]"
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DED4] bg-[#FAF7F2] px-5 py-4 dark:border-[#49413B] dark:bg-[#2C2520]">
        <div>
          <p className="text-xs text-gray-400">Order ID</p>

          <p className="mt-1 font-bold text-[#332522] dark:text-white">
            #{order._id.slice(-8)}
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Clock size={16} />
          <span>{order.requestDate}</span>
        </div>

        <span
          className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
            orderStatus === "Pending"
              ? "bg-yellow-100 text-yellow-700"
              : orderStatus === "Accepted"
                ? "bg-green-100 text-green-700"
                : orderStatus === "Rejected"
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-100 text-gray-700"
          }`}
        >
          {orderStatus}
        </span>
      </div>

      {/* Main Information */}
      <div className="grid grid-cols-1 divide-y divide-[#E8DED4] dark:divide-[#49413B] md:grid-cols-2 xl:grid-cols-3 xl:divide-y-0">
        {/* Customer Information */}
        <div className="p-5">
          <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
            <UserRound size={15} />
            Customer Information
          </h3>

          <div className="flex items-center gap-3">
            <img
              src={order.customerImage || "/default-avatar.png"}
              alt={order.customerName}
              className="h-14 w-14 rounded-full border border-[#E8DED4] object-cover"
            />

            <div className="min-w-0">
              <p className="truncate font-semibold text-[#332522] dark:text-white">
                {order.customerName}
              </p>

              <p className="mt-1 flex items-center gap-1 break-all text-xs text-gray-500 dark:text-gray-400">
                <Mail size={13} className="shrink-0" />
                {order.customerEmail}
              </p>
            </div>
          </div>
        </div>

        {/* Item Information */}
        <div className="border-[#E8DED4] p-5 dark:border-[#49413B] md:border-l">
          <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
            <ShoppingBag size={15} />
            Item Information
          </h3>

          <div className="flex items-center gap-3">
            <img
              src={order.itemImage}
              alt={order.itemName}
              className="h-16 w-16 rounded-xl object-cover"
            />

            <div className="min-w-0">
              <p className="line-clamp-2 font-semibold text-[#332522] dark:text-white">
                {order.itemName}
              </p>

              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {order.category}
              </p>

              <p className="mt-2 text-sm font-bold text-[#A83B3B]">
                ${order.totalPrice} · {order.quantity} item(s)
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Information */}
        <div className="p-5 md:col-span-2 xl:col-span-1 xl:border-l xl:border-[#E8DED4] xl:dark:border-[#49413B]">
          <h3 className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
            <MapPin size={15} />
            Delivery Information
          </h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CalendarDays
                size={18}
                className="mt-0.5 shrink-0 text-[#A83B3B]"
              />

              <div>
                <p className="text-xs text-gray-400">Delivery Date</p>

                <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-200">
                  {order.deliveryDate}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#A83B3B]" />

              <div>
                <p className="text-xs text-gray-400">Delivery Address</p>

                <p className="mt-1 text-sm font-medium leading-6 text-gray-700 dark:text-gray-200">
                  {order.deliveryAddress}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Message */}
      <div className="border-t border-[#E8DED4] px-5 py-5 dark:border-[#49413B]">
        <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400">
          <MessageSquare size={16} className="text-[#A83B3B]" />
          Customer Message
        </h3>

        <div className="rounded-xl border border-[#E8DED4] bg-[#FCFAF5] px-4 py-4 dark:border-[#49413B] dark:bg-[#302923]">
          <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
            {order.customerMessage || "No special message from customer."}
          </p>
        </div>
      </div>

      {/* Card Footer */}
      <div className="flex flex-col gap-4 border-t border-[#E8DED4] bg-[#FAF7F2]/70 px-5 py-5 dark:border-[#49413B] dark:bg-[#2C2520]/50 sm:flex-row sm:items-center sm:justify-between">
        {/* Total Amount */}
        <div>
          <p className="text-xs text-gray-400">Total Order Amount</p>

          <p className="mt-1 text-xl font-bold text-[#A83B3B]">
            ${order.totalPrice}
          </p>
        </div>

        {/* Status Update */}
        <div className="w-full sm:w-auto">
          {orderStatus === "Pending" ? (
            <form
              onSubmit={handleChange}
              className="flex flex-col gap-2 sm:flex-row sm:items-end"
            >
              <div className="w-full sm:w-48">
                <label
                  htmlFor={`status-${order._id}`}
                  className="mb-2 block text-xs font-semibold text-gray-500 dark:text-gray-400"
                >
                  Update Order Status
                </label>

                <select
                  id={`status-${order._id}`}
                  name="orderStatus"
                  defaultValue=""
                  required
                  disabled={loading}
                  className="h-11 w-full rounded-lg border border-[#E8DED4] bg-white px-3 text-sm text-gray-700 outline-none transition focus:border-[#A83B3B] disabled:opacity-50 dark:border-[#49413B] dark:bg-[#241F1B] dark:text-white"
                >
                  <option value="" disabled>
                    Select Status
                  </option>

                  <option value="Accepted">Accept Order</option>
                  <option value="Rejected">Reject Order</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#A83B3B] px-5 text-sm font-semibold text-white transition hover:bg-[#8E3030] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Status"}

                {!loading && <ArrowRight size={16} />}
              </button>
            </form>
          ) : (
            <div
              className={`flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold ${
                orderStatus === "Accepted"
                  ? "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400"
                  : orderStatus === "Rejected"
                    ? "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                    : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
              }`}
            >
              {orderStatus === "Accepted" ? (
                <CheckCircle size={17} />
              ) : (
                <XCircle size={17} />
              )}
              Order {orderStatus}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
