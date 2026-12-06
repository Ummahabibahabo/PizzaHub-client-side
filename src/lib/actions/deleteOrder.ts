"use server";

export const deleteOrderPage = async (id: string) => {
  const res = await fetch(`${process.env.BASE_URL}/delete-my-order/${id}`, {
    method: "DELETE",
  });
  return await res.json();
};
