"use server";

export const getAllTransactions = async () => {
  const res = await fetch(
    `${process.env.BASE_URL}/transactions/all-transactions`,
  );

  return res.json();
};
