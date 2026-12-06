"use server";

import { Order } from "@/app/type.ts";

export const vendorOrderStatus = async (data: Order) => {
  const res = await fetch(
    `${process.env.BASE_URL}/vendor-status-update/${data._id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );
  return await res.json();
};
