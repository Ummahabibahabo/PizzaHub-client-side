"use server";
import { headers } from "next/headers";
import { auth } from "../auth";

export const vendorOrderPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;
  const email = user?.email;
  const res = await fetch(`${process.env.BASE_URL}/vendor-orders/${email}`);
  return res.json();
};
// vendor menuitems by email
export const vendorMenuItemsPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;
  const email = user?.email;
  const res = await fetch(`${process.env.BASE_URL}/vendor-items/${email}`);
  return res.json();
};
