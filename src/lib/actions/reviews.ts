"use server";

import { Review } from "@/app/type.ts";


export const addReviews = async (data:Review) => {
  const res = await fetch(`${process.env.BASE_URL}/add-review`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return res.json();
};
