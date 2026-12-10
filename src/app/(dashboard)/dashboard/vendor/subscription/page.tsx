import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Crown,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Zap,
} from "lucide-react";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { getUserPremiumById } from "@/lib/actions/user";

const SubscriptionPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const userId = session?.user?.id;

  const premiumResult = userId ? await getUserPremiumById(userId) : null;

  const isPremium = premiumResult?.premium === true;

  return (
    <div className=" bg-[#FCFAF5] px-4 py-10 dark:bg-[#171717]">
      <div>
        {/* Back Button */}
        <Link
          href="/dashboard/vendor"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#786C64] hover:text-[#A83B3B] dark:text-gray-400 dark:hover:text-red-400"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Heading */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[#A83B3B]">
            Vendor Subscription
          </p>

          <h1 className="text-3xl font-bold text-[#29211D] dark:text-white sm:text-4xl">
            Subscription Plans
          </h1>

          <p className="mt-3 text-sm text-[#8B7D74] dark:text-gray-400">
            Choose the right plan to grow your food business.
          </p>
        </div>

        {isPremium ? (
          /* Premium Active */
          <div className="mx-auto max-w-2xl overflow-hidden rounded-3xl border border-[#E8DED4] bg-white shadow-xl dark:border-gray-700 dark:bg-[#242424]">
            {/* Premium Header */}
            <div className="relative overflow-hidden bg-[#A83B3B] px-6 py-10 text-center">
              <Sparkles
                size={35}
                className="absolute left-8 top-5 text-white/20"
              />

              <Crown
                size={45}
                className="absolute bottom-5 right-8 text-white/20"
              />

              <div className="relative">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-lg">
                  <Check size={45} className="text-green-600" />
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-white/80">
                  Subscription Active
                </p>

                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  You're Premium!
                </h2>

                <p className="mt-3 text-sm text-white/80">
                  Your Premium subscription is currently active.
                </p>
              </div>
            </div>

            {/* Premium Content */}
            <div className="p-6 sm:p-9">
              {/* Plan Details */}
              <div className="mb-7 flex items-center gap-4 rounded-2xl border border-[#E8DED4] bg-[#FCFAF5] p-5 dark:border-gray-700 dark:bg-[#303030]">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#A83B3B]">
                  <Crown size={28} className="text-white" />
                </div>

                <div className="flex-1">
                  <h3 className="text-lg font-bold text-[#29211D] dark:text-white">
                    PizzaHub Premium
                  </h3>

                  <p className="text-sm text-[#8B7D74] dark:text-gray-400">
                    Monthly Subscription
                  </p>
                </div>

                <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
                  Active
                </span>
              </div>

              {/* Benefits */}
              <h3 className="mb-5 text-lg font-bold text-[#29211D] dark:text-white">
                Your Premium Benefits
              </h3>

              <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {[
                  "Unlimited menu items",
                  "Premium vendor badge",
                  "Featured menu placement",
                  "Better restaurant visibility",
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-3">
                    <ShieldCheck
                      size={19}
                      className="shrink-0 text-green-600"
                    />

                    <span className="text-sm text-[#786C64] dark:text-gray-300">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              {/* Dashboard Button */}
              <Link
                href="/dashboard/vendor"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A83B3B] py-4 font-semibold text-white transition-all duration-300 hover:bg-[#872D2D]"
              >
                Go to Vendor Dashboard
                <ArrowRight size={19} />
              </Link>

              <p className="mt-5 text-center text-xs text-[#9A8D84] dark:text-gray-500">
                Thank you for choosing PizzaHub Premium!
              </p>
            </div>
          </div>
        ) : (
          /* Free and Premium Plans */
          <div className="grid gap-6 md:grid-cols-2">
            {/* Free Plan */}
            <div className="rounded-3xl border border-[#E8DED4] bg-white p-7 shadow-sm dark:border-gray-700 dark:bg-[#242424]">
              <h2 className="text-xl font-bold text-[#29211D] dark:text-white">
                Free Plan
              </h2>

              <p className="mt-2 text-sm text-[#8B7D74] dark:text-gray-400">
                Start your food business with basic features.
              </p>

              <div className="my-6">
                <span className="text-4xl font-bold text-[#29211D] dark:text-white">
                  $0
                </span>

                <span className="text-sm text-[#8B7D74] dark:text-gray-400">
                  {" "}
                  / forever
                </span>
              </div>

              <div className="mb-8 space-y-4">
                {[
                  "Up to 3 active menu items",
                  "Basic vendor profile",
                  "Manage your menu items",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check size={18} className="text-green-600" />

                    <span className="text-sm text-[#786C64] dark:text-gray-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#E8DED4] bg-[#FCFAF5] py-3 text-center text-sm font-semibold text-[#786C64] dark:border-gray-700 dark:bg-[#303030] dark:text-gray-300">
                Current Free Plan
              </div>
            </div>

            {/* Premium Plan */}
            <div className="relative rounded-3xl border-2 border-[#A83B3B] bg-white p-7 shadow-sm dark:bg-[#242424]">
              <div className="absolute -top-4 right-6 rounded-full bg-[#A83B3B] px-4 py-2 text-xs font-bold text-white">
                RECOMMENDED
              </div>

              <div className="flex items-center gap-2">
                <Crown size={23} className="text-[#A83B3B]" />

                <h2 className="text-xl font-bold text-[#29211D] dark:text-white">
                  Premium Plan
                </h2>
              </div>

              <p className="mt-2 text-sm text-[#8B7D74] dark:text-gray-400">
                Unlock more opportunities for your food business.
              </p>

              <div className="my-6">
                <span className="text-4xl font-bold text-[#29211D] dark:text-white">
                  $20
                </span>

                <span className="text-sm text-[#8B7D74] dark:text-gray-400">
                  {" "}
                  / month
                </span>
              </div>

              <div className="mb-8 space-y-4">
                {[
                  "Unlimited menu items",
                  "Premium vendor badge",
                  "Featured menu placement",
                  "Better restaurant visibility",
                ].map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <Check size={18} className="text-green-600" />

                    <span className="text-sm text-[#786C64] dark:text-gray-300">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/payment"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#A83B3B] py-4 font-semibold text-white transition-all duration-300 hover:bg-[#872D2D]"
              >
                <Zap size={18} />
                Upgrade to Premium
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionPage;
