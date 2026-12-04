"use server";
import { headers } from "next/headers";
import { auth } from "../auth";

export const getMenusCount = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user;
  const email = user?.email;
  const res = await fetch(`${process.env.BASE_URL}/add-menus/count/${email}`);
  const data = await res.json();
  return data.count;
};
