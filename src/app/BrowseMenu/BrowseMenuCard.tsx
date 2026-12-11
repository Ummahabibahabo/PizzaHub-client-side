
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ArrowUpRight,
  Pizza,
  Star,
} from "lucide-react";
import { MenuItem } from "../type.ts";

const BrowseMenuCard = ({ item }: { item: MenuItem }) => {

  // Calculate Average Rating
  const totalRating =
    item.reviews?.reduce((total, review) => {
      return total + review.rating;
    }, 0) || 0;

  const reviewCount = item.reviews?.length || 0;

  const averageRating =
    reviewCount > 0
      ? (totalRating / reviewCount).toFixed(1)
      : "0.0";

  return (
    <div className="group overflow-hidden rounded-2xl border border-[#E8DED4] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Pizza Image */}
      <div className="relative h-52 w-full overflow-hidden bg-[#FCFAF5]">
        <Image
          src={item.image}
          alt={item.itemName}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        {/* Category - Left Side */}
        <span className="absolute left-3 top-3 rounded-full bg-[#A83B3B] px-3 py-1 text-xs font-semibold text-white">
          {item.category}
        </span>

        {/* Rating - Right Side */}
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#332522] shadow-sm">
          <Star
            size={14}
            className="fill-[#E9A23B] text-[#E9A23B]"
          />

          {reviewCount > 0 ? (
            <>
              {averageRating}
              <span className="text-gray-400">
                ({reviewCount})
              </span>
            </>
          ) : (
            <span>No rating</span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5">

        {/* Name and Price */}
        <div className="flex items-start justify-between gap-3">
          <h2 className="line-clamp-1 text-lg font-bold text-[#332522]">
            {item.itemName}
          </h2>

          <p className="shrink-0 text-lg font-bold text-[#A83B3B]">
            ${item.price}
          </p>
        </div>

        {/* Description */}
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
          {item.description}
        </p>

        {/* Location */}
        <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={16} className="text-[#A83B3B]" />
          <span>{item.location}</span>
        </div>

        {/* Vendor Information */}
        <div className="mt-5 flex items-center justify-between border-t border-[#E8DED4] pt-4">

          <div className="flex min-w-0 items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#E8DED4]">

              {item.vendorImage ? (
                <Image
                  src={item.vendorImage}
                  alt={item.vendorName}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#FCFAF5]">
                  <Pizza
                    size={18}
                    className="text-[#A83B3B]"
                  />
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="text-xs text-gray-400">
                Prepared by
              </p>

              <p className="truncate text-sm font-semibold text-[#332522]">
                {item.vendorName}
              </p>
            </div>
          </div>

          {/* View Details */}
          <Link
            href={`/BrowseMenu/${item._id}`}
            className="flex shrink-0 items-center gap-1 rounded-lg bg-[#A83B3B] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#862D2D]"
          >
            Details
            <ArrowUpRight size={15} />
          </Link>

        </div>
      </div>
    </div>
  );
};

export default BrowseMenuCard;
