// import { stripe } from "@/lib/stripe";
// import { redirect } from "next/navigation";
// import Link from "next/link";
// import {
//   CheckCircle2,
//   Crown,
//   ArrowRight,
//   ShieldCheck,
//   Sparkles,
//   CreditCard,
//   Mail,
// } from "lucide-react";
// import { checkoutVerify } from "@/lib/actions/payment";

// export default async function PaymentSuccessPage({
//   searchParams,
// }: {
//   searchParams: Promise<{ session_id?: string }>;
// }) {
//   const { session_id } = await searchParams;

//   if (!session_id)
//     throw new Error("Please provide a valid session_id (`cs_test_...`)");

//   const {
//     status,
//     customer_email,
//     metadata,
//     payment_intent,
//     payment_status,
//     amount_total,
//     currency,
//   } = await stripe.checkout.sessions.retrieve(session_id, {
//     expand: ["line_items", "payment_intent"],
//   });

//   if (status === "open") {
//     return redirect("/");
//   }

//   if (status === "complete" && payment_status === "paid") {
//     console.log({
//       status,
//       customer_email,
//       metadata,
//       payment_intent,
//       payment_status,
//     });

//     const amount = amount_total ? (amount_total / 100).toFixed(2) : "0.00";

//     const paymentCurrency = currency?.toUpperCase() || "USD";
//     const result = await checkoutVerify(session_id);
//     console.log("payment success", result);
//     return (
//       <div className="min-h-screen bg-[#FCFAF5] flex items-center justify-center px-4 py-12">
//         <div className="w-full max-w-xl">
//           {/* Main Card */}
//           <div className="bg-white border border-[#E8DED4] rounded-3xl shadow-xl overflow-hidden">
//             {/* Success Header */}
//             <div className="bg-[#A83B3B] px-6 py-10 text-center relative overflow-hidden">
//               <Sparkles
//                 size={35}
//                 className="absolute top-5 left-8 text-white/20"
//               />

//               <Crown
//                 size={45}
//                 className="absolute bottom-5 right-8 text-white/20"
//               />

//               <div className="relative">
//                 <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
//                   <CheckCircle2 size={48} className="text-green-600" />
//                 </div>

//                 <p className="text-white/80 text-xs font-semibold uppercase tracking-[3px] mb-3">
//                   Payment Successful
//                 </p>

//                 <h1 className="text-3xl sm:text-4xl font-bold text-white">
//                   You're Premium!
//                 </h1>

//                 <p className="text-white/80 text-sm mt-3">
//                   Your payment has been completed successfully.
//                 </p>
//               </div>
//             </div>

//             {/* Content */}
//             <div className="p-6 sm:p-9">
//               {/* Premium Plan */}
//               <div className="flex items-center gap-4 bg-[#FCFAF5] border border-[#E8DED4] rounded-2xl p-5 mb-7">
//                 <div className="w-14 h-14 rounded-xl bg-[#A83B3B] flex items-center justify-center shrink-0">
//                   <Crown size={28} className="text-white" />
//                 </div>

//                 <div className="flex-1">
//                   <h2 className="text-lg font-bold text-[#29211D]">
//                     PizzaHub Premium
//                   </h2>
//                   <p className="text-sm text-[#8B7D74]">Monthly Subscription</p>
//                 </div>

//                 <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full">
//                   Paid
//                 </span>
//               </div>

//               {/* Payment Details */}
//               <h3 className="text-lg font-bold text-[#29211D] mb-5">
//                 Payment Details
//               </h3>

//               <div className="space-y-5 mb-7">
//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 bg-[#FCFAF5] rounded-lg flex items-center justify-center">
//                     <Mail size={19} className="text-[#A83B3B]" />
//                   </div>

//                   <div className="flex-1 min-w-0">
//                     <p className="text-xs text-[#9A8D84]">Customer Email</p>
//                     <p className="text-sm font-semibold text-[#29211D] break-all">
//                       {customer_email || "Not available"}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <div className="w-10 h-10 bg-[#FCFAF5] rounded-lg flex items-center justify-center">
//                     <CreditCard size={19} className="text-[#A83B3B]" />
//                   </div>

//                   <div className="flex-1">
//                     <p className="text-xs text-[#9A8D84]">Payment Method</p>
//                     <p className="text-sm font-semibold text-[#29211D]">
//                       Stripe Checkout
//                     </p>
//                   </div>
//                 </div>
//               </div>

//               {/* Amount */}
//               <div className="bg-[#FCFAF5] border border-dashed border-[#D8C5B8] rounded-xl p-5 mb-7">
//                 <div className="flex justify-between items-center">
//                   <span className="text-sm text-[#786C64]">
//                     Total Amount Paid
//                   </span>

//                   <span className="text-2xl font-bold text-[#A83B3B]">
//                     {paymentCurrency} {amount}
//                   </span>
//                 </div>

//                 <div className="flex justify-between mt-4 pt-4 border-t border-[#E8DED4]">
//                   <span className="text-sm text-[#786C64]">Payment Status</span>

//                   <span className="text-sm font-semibold text-green-600">
//                     {payment_status}
//                   </span>
//                 </div>
//               </div>

//               {/* Benefits */}
//               <div className="mb-8">
//                 <h3 className="font-bold text-[#29211D] mb-4">
//                   Your Premium Benefits
//                 </h3>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
//                   {[
//                     "Unlimited menu items",
//                     "Premium vendor badge",
//                     "Featured menu placement",
//                     "Better restaurant visibility",
//                   ].map((benefit) => (
//                     <div key={benefit} className="flex items-center gap-2">
//                       <ShieldCheck
//                         size={18}
//                         className="text-green-600 shrink-0"
//                       />
//                       <span className="text-sm text-[#786C64]">{benefit}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Dashboard Button */}
//               <Link
//                 href="/dashboard"
//                 className="flex items-center justify-center gap-2 w-full bg-[#A83B3B] hover:bg-[#872D2D] text-white font-semibold py-4 rounded-xl transition-all duration-300"
//               >
//                 Go to Vendor Dashboard
//                 <ArrowRight size={19} />
//               </Link>

//               <p className="text-center text-xs text-[#9A8D84] mt-5">
//                 Thank you for choosing PizzaHub!
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#FCFAF5] flex items-center justify-center px-4">
//       <div className="bg-white border border-[#E8DED4] rounded-2xl p-8 text-center max-w-md w-full">
//         <h1 className="text-2xl font-bold text-[#29211D] mb-3">
//           Payment Not Completed
//         </h1>
//         <p className="text-[#786C64]">
//           Your payment has not been completed yet.
//         </p>
//         <Link
//           href="/payment"
//           className="inline-block mt-6 bg-[#A83B3B] hover:bg-[#872D2D] text-white px-6 py-3 rounded-xl font-semibold transition"
//         >
//           Try Again
//         </Link>
//       </div>
//     </div>
//   );
// }

import { stripe } from "@/lib/stripe";
import { redirect } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Crown,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  CreditCard,
  Mail,
} from "lucide-react";

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id } = await searchParams;

  if (!session_id) {
    throw new Error("Please provide a valid session_id (`cs_test_...`)");
  }

  const {
    id,
    status,
    customer_email,
    metadata,
    payment_intent,
    payment_status,
    amount_total,
    currency,
    subscription,
  } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  });

  console.log("Stripe Checkout Session:", {
    id,
    status,
    customer_email,
    metadata,
    payment_intent,
    payment_status,
    amount_total,
    currency,
    subscription,
  });

  if (status === "open") {
    console.log("Payment Status: Checkout session is still open");
    return redirect("/");
  }

  if (status === "complete" && payment_status === "paid") {
    console.log("Payment Successful:", {
      sessionId: id,
      vendorId: metadata?.userId,
      customerEmail: customer_email,
      paymentIntent: payment_intent,
      paymentStatus: payment_status,
      amount: amount_total ? amount_total / 100 : 0,
      currency,
      subscription,
    });

    const amount = amount_total ? (amount_total / 100).toFixed(2) : "0.00";

    const paymentCurrency = currency?.toUpperCase() || "USD";

    return (
      <div className="min-h-screen bg-[#FCFAF5] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-xl">
          {/* Main Card */}
          <div className="bg-white border border-[#E8DED4] rounded-3xl shadow-xl overflow-hidden">
            {/* Success Header */}
            <div className="bg-[#A83B3B] px-6 py-10 text-center relative overflow-hidden">
              <Sparkles
                size={35}
                className="absolute top-5 left-8 text-white/20"
              />

              <Crown
                size={45}
                className="absolute bottom-5 right-8 text-white/20"
              />

              <div className="relative">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg">
                  <CheckCircle2 size={48} className="text-green-600" />
                </div>

                <p className="text-white/80 text-xs font-semibold uppercase tracking-[3px] mb-3">
                  Payment Successful
                </p>

                <h1 className="text-3xl sm:text-4xl font-bold text-white">
                  You're Premium!
                </h1>

                <p className="text-white/80 text-sm mt-3">
                  Your payment has been completed successfully.
                </p>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 sm:p-9">
              {/* Premium Plan */}
              <div className="flex items-center gap-4 bg-[#FCFAF5] border border-[#E8DED4] rounded-2xl p-5 mb-7">
                <div className="w-14 h-14 rounded-xl bg-[#A83B3B] flex items-center justify-center shrink-0">
                  <Crown size={28} className="text-white" />
                </div>

                <div className="flex-1">
                  <h2 className="text-lg font-bold text-[#29211D]">
                    PizzaHub Premium
                  </h2>
                  <p className="text-sm text-[#8B7D74]">Monthly Subscription</p>
                </div>

                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full">
                  Paid
                </span>
              </div>

              {/* Payment Details */}
              <h3 className="text-lg font-bold text-[#29211D] mb-5">
                Payment Details
              </h3>

              <div className="space-y-5 mb-7">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FCFAF5] rounded-lg flex items-center justify-center">
                    <Mail size={19} className="text-[#A83B3B]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#9A8D84]">Customer Email</p>
                    <p className="text-sm font-semibold text-[#29211D] break-all">
                      {customer_email || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FCFAF5] rounded-lg flex items-center justify-center">
                    <CreditCard size={19} className="text-[#A83B3B]" />
                  </div>

                  <div className="flex-1">
                    <p className="text-xs text-[#9A8D84]">Payment Method</p>
                    <p className="text-sm font-semibold text-[#29211D]">
                      Stripe Checkout
                    </p>
                  </div>
                </div>
              </div>

              {/* Amount */}
              <div className="bg-[#FCFAF5] border border-dashed border-[#D8C5B8] rounded-xl p-5 mb-7">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#786C64]">
                    Total Amount Paid
                  </span>

                  <span className="text-2xl font-bold text-[#A83B3B]">
                    {paymentCurrency} {amount}
                  </span>
                </div>

                <div className="flex justify-between mt-4 pt-4 border-t border-[#E8DED4]">
                  <span className="text-sm text-[#786C64]">Payment Status</span>

                  <span className="text-sm font-semibold text-green-600">
                    {payment_status}
                  </span>
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-8">
                <h3 className="font-bold text-[#29211D] mb-4">
                  Your Premium Benefits
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Unlimited menu items",
                    "Premium vendor badge",
                    "Featured menu placement",
                    "Better restaurant visibility",
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2">
                      <ShieldCheck
                        size={18}
                        className="text-green-600 shrink-0"
                      />
                      <span className="text-sm text-[#786C64]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dashboard Button */}
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 w-full bg-[#A83B3B] hover:bg-[#872D2D] text-white font-semibold py-4 rounded-xl transition-all duration-300"
              >
                Go to Vendor Dashboard
                <ArrowRight size={19} />
              </Link>

              <p className="text-center text-xs text-[#9A8D84] mt-5">
                Thank you for choosing PizzaHub!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  console.log("Payment Not Completed:", {
    sessionId: id,
    status,
    paymentStatus: payment_status,
  });

  return (
    <div className="min-h-screen bg-[#FCFAF5] flex items-center justify-center px-4">
      <div className="bg-white border border-[#E8DED4] rounded-2xl p-8 text-center max-w-md w-full">
        <h1 className="text-2xl font-bold text-[#29211D] mb-3">
          Payment Not Completed
        </h1>

        <p className="text-[#786C64]">
          Your payment has not been completed yet.
        </p>

        <Link
          href="/payment"
          className="inline-block mt-6 bg-[#A83B3B] hover:bg-[#872D2D] text-white px-6 py-3 rounded-xl font-semibold transition"
        >
          Try Again
        </Link>
      </div>
    </div>
  );
}
