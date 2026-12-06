"use client";

import { useState } from "react";
import { MenuItem } from "@/app/type.ts";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { OrderPost } from "@/lib/actions/orderPost";

import {
  ShoppingBag,
  ArrowRight,
  CalendarDays,
  MapPin,
  User,
  Plus,
  Minus,
  MessageSquare,
} from "lucide-react";

import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

interface CustomerOrderProps {
  detailsData: MenuItem;
}

export function CustomerOrderPage({ detailsData }: CustomerOrderProps) {
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  // Customer Information
  const { data: session, isPending } = authClient.useSession();

  const customer = session?.user;

  // Price Calculation
  const itemPrice = Number(detailsData.price);
  const totalPrice = itemPrice * quantity;

  // Handle Order
  const handleOrderButton = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Check Login
    if (isPending) {
      toast.info("Please wait...");
      return;
    }

    if (!customer?.email) {
      toast.error("Please login first!");
      return;
    }

    const formData = new FormData(e.currentTarget);

    // Order Data
    const orderData = {
      customerId: customer.id,
      customerName: customer.name,
      customerEmail: customer.email,
      customerImage: customer.image,

      // Delivery Information
      deliveryDate: new Date(
        formData.get("deliveryDate") as string,
      ).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),

      deliveryAddress: formData.get("deliveryAddress") as string,

      // Customer Message
      customerMessage: formData.get("customerMessage") as string,

      // Item Information
      itemId: detailsData._id,
      itemName: detailsData.itemName,
      itemImage: detailsData.image,
      category: detailsData.category,
      price: detailsData.price,

      quantity: quantity,
      totalPrice: totalPrice,

      // Vendor Information
      vendorName: detailsData.vendorName,
      vendorEmail: detailsData.vendorEmail,
      vendorImage: detailsData.vendorImage,

      // Request Date
      requestDate: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }),

      orderStatus: "Pending" as const,
    };

    setLoading(true);

    const result = await OrderPost(orderData);

    console.log("OrderData", result);

    if (result) {
      toast.success(`${detailsData.itemName} order placed successfully!`);

      router.push("/dashboard/customer/my-orders");
    } else {
      toast.error("Failed to place order!");
      setLoading(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#A83B3B] py-6 text-base font-semibold text-white shadow-md shadow-[#A83B3B]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#872D2D] hover:shadow-lg">
            <ShoppingBag size={20} />
            Order Now
            <ArrowRight size={18} />
          </Button>
        }
      />

      <DialogContent className="max-h-[90vh] overflow-y-auto border border-[#E8DED4] bg-[#FCFAF5] p-0 sm:max-w-lg">
        {/* Header */}
        <div className="bg-[#A83B3B] px-6 py-7 text-white">
          <DialogHeader>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <ShoppingBag size={25} />
            </div>

            <DialogTitle className="text-2xl font-bold text-white">
              Place Your Order
            </DialogTitle>

            <DialogDescription className="text-sm leading-6 text-white/80">
              Fill in your delivery information to place your order.
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Form Body */}
        <form onSubmit={handleOrderButton} className="space-y-5 px-6 py-6">
          {/* Item Information */}
          <div className="rounded-xl border border-[#E8DED4] bg-white p-4">
            <h3 className="mb-3 font-semibold text-[#332522]">
              Item Information
            </h3>

            <div className="flex items-center gap-4">
              <img
                src={detailsData.image}
                alt={detailsData.itemName}
                className="h-20 w-20 rounded-lg object-cover"
              />

              <div>
                <p className="font-semibold text-[#332522]">
                  {detailsData.itemName}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {detailsData.category}
                </p>

                <p className="mt-1 font-semibold text-[#A83B3B]">
                  $ {itemPrice.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-[#332522]">
                Quantity
              </span>

              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity(quantity - 1)}
                  className="h-9 w-9 border-[#E8DED4] p-0"
                >
                  <Minus size={16} />
                </Button>

                <span className="min-w-6 text-center font-semibold text-[#332522]">
                  {quantity}
                </span>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setQuantity(quantity + 1)}
                  className="h-9 w-9 border-[#E8DED4] p-0"
                >
                  <Plus size={16} />
                </Button>
              </div>
            </div>
          </div>

          {/* Vendor Information */}
          <div className="rounded-xl border border-[#E8DED4] bg-white p-4">
            <h3 className="mb-3 font-semibold text-[#332522]">
              Vendor Information
            </h3>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <User size={16} className="text-[#A83B3B]" />
              <span>{detailsData.vendorName}</span>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              {detailsData.vendorEmail}
            </p>
          </div>

          {/* Delivery Date */}
          <div>
            <label
              htmlFor="deliveryDate"
              className="mb-2 block text-sm font-semibold text-[#332522]"
            >
              <CalendarDays size={16} className="mr-2 inline text-[#A83B3B]" />
              Delivery Date
            </label>

            <input
              type="date"
              id="deliveryDate"
              name="deliveryDate"
              required
              min={new Date().toISOString().split("T")[0]}
              className="w-full rounded-lg border border-[#E8DED4] bg-white px-4 py-3 text-sm outline-none focus:border-[#A83B3B]"
            />
          </div>

          {/* Delivery Address */}
          <div>
            <label
              htmlFor="deliveryAddress"
              className="mb-2 block text-sm font-semibold text-[#332522]"
            >
              <MapPin size={16} className="mr-2 inline text-[#A83B3B]" />
              Delivery Address
            </label>

            <textarea
              id="deliveryAddress"
              name="deliveryAddress"
              rows={3}
              placeholder="Enter your full delivery address..."
              required
              className="w-full resize-none rounded-lg border border-[#E8DED4] bg-white px-4 py-3 text-sm outline-none focus:border-[#A83B3B]"
            />
          </div>

          {/* Customer Message */}
          <div>
            <label
              htmlFor="customerMessage"
              className="mb-2 block text-sm font-semibold text-[#332522]"
            >
              <MessageSquare size={16} className="mr-2 inline text-[#A83B3B]" />
              Customer Message
              <span className="ml-2 text-xs font-normal text-gray-400">
                (Optional)
              </span>
            </label>

            <textarea
              id="customerMessage"
              name="customerMessage"
              rows={3}
              placeholder="Write any special instructions for the vendor..."
              className="w-full resize-none rounded-lg border border-[#E8DED4] bg-white px-4 py-3 text-sm outline-none focus:border-[#A83B3B]"
            />

            <p className="mt-1 text-xs text-gray-400">
              You can share any special instructions about your order.
            </p>
          </div>

          {/* Order Information */}
          <div className="rounded-xl border border-[#E8DED4] bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Request Date</span>

              <span className="text-sm font-medium text-[#332522]">
                {new Date().toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-gray-500">Quantity</span>

              <span className="text-sm font-medium text-[#332522]">
                {quantity}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-gray-500">Total Price</span>

              <span className="text-lg font-bold text-[#A83B3B]">
                $ {totalPrice.toFixed(2)}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-gray-500">Order Status</span>

              <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
                Pending
              </span>
            </div>
          </div>

          {/* Footer */}
          <DialogFooter className="flex-row justify-end gap-3 border-t border-[#E8DED4] bg-white px-6 py-4">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="border-[#E8DED4] text-gray-600 hover:bg-[#FCFAF5]"
                >
                  Cancel
                </Button>
              }
            />

            <Button
              type="submit"
              disabled={loading || isPending || !customer?.email}
              className="bg-[#A83B3B] text-white hover:bg-[#872D2D]"
            >
              {loading ? "Placing Order..." : "Confirm Order"}
              <ArrowRight size={16} />
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
