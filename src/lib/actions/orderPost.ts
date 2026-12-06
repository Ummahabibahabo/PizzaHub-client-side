"use server";
import { OrderData } from "@/app/type.ts";

export const OrderPost = async (orderData: OrderData) => {
  const res = await fetch(`${process.env.BASE_URL}/menu-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(orderData),
  });

  return res.json();
};
