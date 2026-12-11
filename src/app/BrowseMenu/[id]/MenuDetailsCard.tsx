"use client";

import Image from "next/image";
import Link from "next/link";

import {
  MapPin,
  ArrowLeft,
  UserRound,
  Mail,
  Tag,
  CheckCircle,
  Star,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { MenuItem } from "@/app/type.ts";
import { CustomerOrderPage } from "@/app/(dashboard)/dashboard/customer/my-orders/customerOrderPage";

interface MenuDetailsProps {
  detailsData: MenuItem;
  alreadyOrdered: boolean;
}

const MenuDetailsCard = ({
  detailsData,
  alreadyOrdered,
}: MenuDetailsProps) => {
  console.log("Details Data", detailsData);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  // Order Permission
  const canOrder =
    user?.role === "customer" ||
    (user?.role === "vendor" && user?.email !== detailsData.vendorEmail);

  // Review Rating
  const reviews = detailsData.reviews || [];

  const totalRating = reviews.reduce(
    (total, review) => total + review.rating,
    0
  );

  const averageRating =
    reviews.length > 0
      ? (totalRating / reviews.length).toFixed(1)
      : "0.0";

  return (
    <div className="bg-[#FCFAF5] px-4 py-10 md:px-8">
      <div>
        {/* Back Button */}
        <Link
          href="/BrowseMenu"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#A83B3B]"
        >
          <ArrowLeft size={18} />
          Back to Menu
        </Link>

        {/* Main Details */}
        <div className="grid gap-10 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">

          {/* Product Image */}
          <div>
            <div className="relative h-[320px] overflow-hidden rounded-2xl bg-[#F8F1EA]">
              <Image
                src={detailsData.image}
                alt={detailsData.itemName}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              <span className="absolute left-4 top-4 rounded-full bg-[#A83B3B] px-4 py-2 text-xs font-semibold text-white">
                {detailsData.category}
              </span>
            </div>

            {/* Gallery */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              <div className="relative h-20 overflow-hidden rounded-xl border-2 border-[#A83B3B]">
                <Image
                  src={detailsData.image}
                  alt={detailsData.itemName}
                  fill
                  className="object-cover"
                  sizes="100px"
                />
              </div>
            </div>
          </div>

          {/* Product Information */}
          <div className="flex flex-col">
            <span className="mb-3 w-fit rounded-full bg-[#F9EDE7] px-4 py-2 text-xs font-semibold text-[#A83B3B]">
              {detailsData.category}
            </span>

            <h1 className="text-3xl font-bold leading-tight text-[#292524] md:text-4xl">
              {detailsData.itemName}
            </h1>

            {/* Price */}
            <div className="mt-6">
              <p className="text-sm font-medium text-gray-500">
                Price
              </p>

              <p className="mt-1 text-3xl font-bold text-[#A83B3B]">
                ${detailsData.price}
              </p>
            </div>

            {/* Description */}
            <div className="mt-7">
              <h2 className="mb-3 text-lg font-semibold text-gray-800">
                Description
              </h2>

              <p className="text-sm leading-7 text-gray-600">
                {detailsData.description}
              </p>
            </div>

            {/* Location */}
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-[#FCFAF5] p-4">
              <div className="rounded-full bg-[#F9EDE7] p-3 text-[#A83B3B]">
                <MapPin size={20} />
              </div>

              <div>
                <p className="text-xs text-gray-500">
                  Available Location
                </p>

                <p className="mt-1 font-semibold text-gray-800">
                  {detailsData.location}
                </p>
              </div>
            </div>

            {/* Order Button */}
            {canOrder &&
              (alreadyOrdered ? (
                <div className="mt-8 space-y-3">
                  <div className="flex items-center justify-center gap-2 rounded-xl bg-green-50 p-4 text-sm font-semibold text-green-700">
                    <CheckCircle size={20} />
                    <span>Already You Ordered</span>
                  </div>
                </div>
              ) : (
                <CustomerOrderPage detailsData={detailsData} />
              ))}

            {/* Own Item Message */}
            {user?.role === "vendor" &&
              user?.email === detailsData.vendorEmail && (
                <p className="mt-8 rounded-xl bg-[#F9EDE7] p-4 text-center text-sm font-medium text-[#A83B3B]">
                  You cannot order your own items.
                </p>
              )}

            {/* Admin Message */}
            {user?.role === "admin" && (
              <p className="mt-8 rounded-xl bg-gray-100 p-4 text-center text-sm font-medium text-gray-600">
                Admins cannot place customer orders.
              </p>
            )}

            {/* Login Message */}
            {!user && (
              <Link
                href="/signIn"
                className="mt-8 flex w-full items-center justify-center rounded-xl bg-[#A83B3B] py-4 font-semibold text-white transition hover:bg-[#872D2D]"
              >
                Login to Order
              </Link>
            )}
          </div>
        </div>

        {/* Vendor Information */}
        <div className="mt-10 rounded-3xl border border-[#EFE5DC] bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-gray-800">
            Vendor Information
          </h2>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

            {/* Vendor Image */}
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#F9EDE7]">
              <Image
                src={detailsData.vendorImage || "/default-avatar.png"}
                alt={detailsData.vendorName || "Vendor"}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>

            {/* Vendor Details */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <UserRound size={17} className="text-[#A83B3B]" />

                <p className="font-semibold text-gray-800">
                  {detailsData.vendorName}
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Mail size={17} className="text-[#A83B3B]" />

                <p>{detailsData.vendorEmail}</p>
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Tag size={17} className="text-[#A83B3B]" />

                <p>PizzaHub Vendor</p>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="mt-10 rounded-3xl border border-[#EFE5DC] bg-white p-6 shadow-sm">

          {/* Review Header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                Customer Reviews
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                What customers say about this menu
              </p>
            </div>

            {reviews.length > 0 && (
              <div className="rounded-xl bg-[#FCFAF5] px-5 py-3">
                <div className="flex items-center gap-2">
                  <Star
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <span className="text-2xl font-bold text-gray-800">
                    {averageRating}
                  </span>
                </div>

                <p className="mt-1 text-xs text-gray-500">
                  {reviews.length} Customer Reviews
                </p>
              </div>
            )}
          </div>

          {/* No Reviews */}
          {reviews.length === 0 ? (
            <div className="rounded-2xl bg-[#FCFAF5] py-12 text-center">
              <Star
                size={35}
                className="mx-auto mb-3 text-gray-300"
              />

              <h3 className="font-semibold text-gray-700">
                No Reviews Yet
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Be the first customer to share your experience!
              </p>
            </div>
          ) : (
            /* Review List */
            <div className="space-y-4">
              {reviews.map((review, index) => (
                <div
                  key={review.orderId || index}
                  className="rounded-2xl border border-[#EFE5DC] p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                    {/* Customer Name & Rating */}
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {review.customerName}
                      </h3>

                      <div className="mt-2 flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={16}
                            className={
                              star <= review.rating
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }
                          />
                        ))}

                        <span className="ml-2 text-sm font-semibold text-gray-600">
                          {review.rating}/5
                        </span>
                      </div>
                    </div>

                    {/* Review Date */}
                    <p className="text-xs text-gray-400">
                      {new Date(review.createdAt).toLocaleDateString(
                        "en-GB",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>

                  {/* Customer Comment */}
                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuDetailsCard;