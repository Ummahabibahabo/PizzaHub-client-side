"use server";
export const getUserPremiumById = async (userId: string) => {
  const res = await fetch(`${process.env.BASE_URL}/users/${userId}/premium`);
  return res.json();
};
export const getAllUsers = async () => {
  const res = await fetch(`${process.env.BASE_URL}/users`);
  return res.json();
};
