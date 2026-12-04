"use server";

export const checkoutVerify = async (sessionId: string) => {
  const res = await fetch(`${process.env.BASE_URL}/payments/checkout-verify`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({ sessionId }),
  });
  return res.json();
};
