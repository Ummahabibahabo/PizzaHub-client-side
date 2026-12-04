import React from "react";
import Link from "next/link";
import { ArrowLeft, Check, Crown, ShieldCheck, CreditCard } from "lucide-react";

const PaymentPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ canceled?: string }>;
}) => {
  const { canceled } = await searchParams;
  if (canceled) {
    console.log(
      "Order canceled -- continue to shop around and check out when you're ready.",
    );
  }
  const features = [
    "Unlimited menu item listing",
    "Premium vendor badge",
    "Featured menu placement",
    "More visibility to customers",
  ];

  return (
    <div className="min-h-screen bg-[#FCFAF5] px-4 py-10 dark:bg-[#171412] md:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Back Button */}
        <Link
          href="/dashboard/vendor"
          className="mb-8 inline-flex items-center gap-2 rounded-xl border border-[#E8DED4] bg-white px-4 py-2.5 text-sm font-semibold text-[#51443E] transition hover:bg-[#F9EDE7] dark:border-[#49413b] dark:bg-[#25201D] dark:text-[#e8ded5]"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5E5DE] text-[#A83B3B] dark:bg-[#492c29]">
            <Crown size={28} />
          </div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#A83B3B]">
            PizzaHub Premium
          </p>

          <h1 className="text-3xl font-bold text-[#29211E] dark:text-white md:text-4xl">
            Upgrade Your Plan
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500 dark:text-[#b8ada5]">
            You've reached the 3 menu item limit on your Free Plan. Upgrade to
            Premium to add unlimited menu items.
          </p>
        </div>

        {/* Payment Card */}
        <div className="overflow-hidden rounded-3xl border border-[#E8DED4] bg-white shadow-lg shadow-[#A83B3B]/5 dark:border-[#49413b] dark:bg-[#25201D]">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-[#A83B3B] to-[#762929] px-6 py-7 text-white md:px-9">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#FFD7A3]">
                  Premium Membership
                </p>

                <h2 className="mt-2 text-2xl font-bold">Premium Plan</h2>
              </div>

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-[#FFD7A3]">
                <Crown size={30} />
              </div>
            </div>

            <div className="mt-7 flex items-end gap-2">
              <span className="text-4xl font-extrabold">$20.00</span>
              <span className="mb-1 text-sm text-white/75">/ month</span>
            </div>

            <p className="mt-2 text-xs text-white/75">
              Simple pricing. More opportunities for your restaurant.
            </p>
          </div>

          {/* Card Body */}
          <div className="p-6 md:p-9">
            <h3 className="mb-5 text-base font-bold text-[#29211E] dark:text-white">
              What you'll get
            </h3>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5E5DE] text-[#A83B3B] dark:bg-[#492c29]">
                    <Check size={14} />
                  </div>

                  <p className="text-sm text-[#51443E] dark:text-[#e8ded5]">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="my-7 border-t border-dashed border-[#E8DED4] dark:border-[#49413b]" />

            {/* Price Details */}
            <h3 className="mb-4 text-base font-bold text-[#29211E] dark:text-white">
              Payment Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-500 dark:text-[#b8ada5]">
                <span>Premium Subscription</span>
                <span>$20.00</span>
              </div>

              <div className="flex justify-between text-gray-500 dark:text-[#b8ada5]">
                <span>Billing Period</span>
                <span>1 Month</span>
              </div>

              <div className="border-t border-[#E8DED4] pt-4 dark:border-[#49413b]">
                <div className="flex justify-between font-bold text-[#29211E] dark:text-white">
                  <span>Total Amount</span>
                  <span className="text-xl text-[#A83B3B]">$20.00</span>
                </div>
              </div>
            </div>

            {/* Payment Button */}
            <form action="/api/checkout_sessions" method="POST">
              <section>
                <button
                  type="submit"
                  role="link"
                  className="mt-7 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#A83B3B] px-5 py-4 text-sm font-bold text-white opacity-80"
                >
                  <CreditCard size={18} />
                  Pay $20.00
                </button>
              </section>
            </form>

            <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
              <ShieldCheck size={15} />
              Secure payment powered by Stripe (coming soon)
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <p className="mt-7 text-center text-xs leading-6 text-gray-400 dark:text-[#91877f]">
          By upgrading, you agree to the PizzaHub Premium subscription terms.
        </p>

        <p className="mt-5 text-center text-xs text-gray-400 dark:text-[#91877f]">
          © 2026 PizzaHub. Fresh pizza, bigger opportunities.
        </p>
      </div>
    </div>
  );
};

export default PaymentPage;
