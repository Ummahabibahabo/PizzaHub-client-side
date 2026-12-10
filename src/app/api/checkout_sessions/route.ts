import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { getSession } from "@/lib/core/server";

export async function POST() {
  try {
    const UserSession = await getSession();

    if (!UserSession?.user) {
      return NextResponse.json(
        {
          success: false,
          message: "Please login first",
        },
        { status: 401 },
      );
    }

    const headersList = await headers();
    const origin = headersList.get("origin");

    if (!origin) {
      return NextResponse.json(
        {
          success: false,
          message: "Origin not found",
        },
        { status: 400 },
      );
    }

    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price: "price_1UirkyImhzaUrs2MH6m9PEpP",
          quantity: 1,
        },
      ],

      mode: "subscription",

      customer_email: UserSession.user.email,

      metadata: {
        userId: UserSession.user.id,
        vendorName: UserSession.user.name,
        vendorEmail: UserSession.user.email,
        plan: "Premium",
      },

      success_url: `${origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,

      cancel_url: `${origin}/payment/cancel`,

      integration_identifier: "pizzaHub_web_001",
    });

    return NextResponse.redirect(session.url as string, 303);
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));

    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
