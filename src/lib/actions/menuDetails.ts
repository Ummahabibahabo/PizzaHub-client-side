"use server";
export const getDetails = async (id: string) => {
  const res = await fetch(`${process.env.BASE_URL}/menu/${id}`);
  const detailsData = await res.json();
  return detailsData;
};
