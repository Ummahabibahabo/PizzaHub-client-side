import Link from "next/link";
import {
  XCircle,
  Crown,
  ArrowRight,
  RefreshCcw,
  ShieldCheck,
} from "lucide-react";

const PaymentCancelPage = () => {
  return (
    <div className=" bg-[#FCFAF5] flex items-center justify-center px-4 py-12 dark:bg-[#171412]">
      <div>
        <div className="bg-white border border-[#E8DED4] rounded-3xl shadow-xl overflow-hidden dark:bg-[#25201D] dark:border-[#49413b]">
          {/* Header */}
          <div className="bg-[#A83B3B] px-6 py-10 text-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
              <XCircle size={48} className="text-[#A83B3B]" />
            </div>

            <p className="text-white/80 text-xs font-semibold uppercase tracking-[3px] mb-3">
              Payment Cancelled
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-white">
              Payment Cancelled!
            </h1>

            <p className="text-white/80 text-sm mt-3">
              Your payment was not completed.
            </p>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-9">
            {/* Premium Plan */}
            <div className="flex items-center gap-4 bg-[#FCFAF5] border border-[#E8DED4] rounded-2xl p-5 mb-7 dark:bg-[#302923] dark:border-[#49413b]">
              <div className="w-14 h-14 rounded-xl bg-[#A83B3B] flex items-center justify-center shrink-0">
                <Crown size={28} className="text-white" />
              </div>

              <div className="flex-1">
                <h2 className="text-lg font-bold text-[#29211D] dark:text-white">
                  PizzaHub Premium
                </h2>

                <p className="text-sm text-[#8B7D74] dark:text-[#b8ada5]">
                  Monthly Subscription
                </p>
              </div>

              <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1.5 rounded-full">
                Cancelled
              </span>
            </div>

            {/* Message */}
            <h3 className="text-lg font-bold text-[#29211D] dark:text-white mb-4">
              What happened?
            </h3>

            <p className="text-sm text-[#786C64] dark:text-[#b8ada5] leading-7 mb-6">
              You cancelled the Stripe Checkout process before completing your
              payment. No payment was completed through this checkout session.
            </p>

            {/* Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-7">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={21}
                  className="text-amber-600 shrink-0 mt-0.5"
                />

                <p className="text-sm text-amber-800">
                  Your subscription has not been upgraded. You can try again
                  whenever you are ready.
                </p>
              </div>
            </div>

            {/* Try Again */}
            <Link
              href="/payment"
              className="flex items-center justify-center gap-2 w-full bg-[#A83B3B] hover:bg-[#872D2D] text-white font-semibold py-4 rounded-xl transition-all duration-300"
            >
              <RefreshCcw size={18} />
              Try Again
              <ArrowRight size={19} />
            </Link>

            {/* Dashboard */}
            <Link
              href="/dashboard/vendor"
              className="block text-center text-sm font-semibold text-[#786C64] hover:text-[#A83B3B] mt-5 dark:text-[#b8ada5]"
            >
              Back to Vendor Dashboard
            </Link>

            <p className="text-center text-xs text-[#9A8D84] mt-6">
              Thank you for choosing PizzaHub!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentCancelPage;
