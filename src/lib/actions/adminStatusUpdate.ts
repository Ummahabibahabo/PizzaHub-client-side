"use server";

import { MenuItem, User } from "@/app/type.ts";

export const adminStatusUpdate = async (data: MenuItem) => {
  const res = await fetch(
    `${process.env.BASE_URL}/admin-status-update/${data._id}`,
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

export const updateUserBlockStatus = async (data: User, isBlocked: boolean) => {
  const res = await fetch(
    `${process.env.BASE_URL}/admin-user-block/${data._id}`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ isBlocked }),
    },
  );

  return res.json();
};
