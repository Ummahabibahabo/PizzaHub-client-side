"use server";
import { headers } from "next/headers";
import { auth } from "../auth";

export const myOrderPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;
  const email = user?.email;
  const res = await fetch(`${process.env.BASE_URL}/my-order-by-email/${email}`);
  return res.json();
};
