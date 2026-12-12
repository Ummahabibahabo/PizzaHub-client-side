
import Link from "next/link";
import {
  ShieldAlert,
  ArrowLeft,
  Home,
  LockKeyhole,
} from "lucide-react";

const UnauthorizedPage = () => {
  return (
    <div className="min-h-screen bg-[#FCFAF5] flex items-center justify-center px-4 py-10 relative overflow-hidden">

      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-[#A83B3B]/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-[#A83B3B]/5 rounded-full blur-3xl" />

      <div className="max-w-xl w-full relative">

        <div className="bg-white border border-[#E8DED4] rounded-3xl shadow-xl shadow-[#A83B3B]/5 px-6 py-12 sm:px-12 text-center">

          {/* Logo / Brand */}
          <div className="flex items-center justify-center gap-2 mb-10">
            <div className="bg-[#A83B3B] p-2 rounded-xl">
              <LockKeyhole className="text-white" size={20} />
            </div>
            <span className="text-xl font-bold text-[#A83B3B]">
              PizzaHub
            </span>
          </div>

          {/* Icon */}
          <div className="relative flex justify-center mb-7">
            <div className="w-28 h-28 rounded-full bg-[#A83B3B]/5 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-[#A83B3B]/10 flex items-center justify-center">
                <ShieldAlert
                  size={42}
                  className="text-[#A83B3B]"
                  strokeWidth={1.6}
                />
              </div>
            </div>
          </div>

          {/* Error Code */}
          <div className="mb-2">
            <h1 className="text-7xl sm:text-8xl font-extrabold text-[#A83B3B] tracking-tight">
              403
            </h1>
          </div>

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-bold text-[#292524] mb-4">
            Access Forbidden!
          </h2>

          {/* Description */}
          <p className="text-gray-500 text-sm sm:text-base leading-7 max-w-sm mx-auto mb-8">
            Oops! You don't have permission to access this page.
            Please make sure you are using the correct account
            or contact the administrator for assistance.
          </p>

          {/* Warning */}
          <div className="bg-[#FCFAF5] border border-[#E8DED4] rounded-xl p-4 mb-8 flex items-center gap-3 text-left">
            <ShieldAlert
              size={22}
              className="text-[#A83B3B] shrink-0"
            />
            <p className="text-xs sm:text-sm text-gray-600">
              Your account does not have the required
              permissions to view this content.
            </p>
          </div>

          {/* Home Button */}
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#A83B3B] hover:bg-[#8E3030] text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-[#A83B3B]/20 hover:-translate-y-0.5"
          >
            <Home size={19} />
            Back to Home
          </Link>

          {/* Footer */}
          <div className="mt-10 pt-6 border-t border-[#E8DED4]">
            <p className="text-xs text-gray-400">
              © 2026 PizzaHub. All rights reserved.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              Fresh Food, Happy Moments!
            </p>
          </div>

        </div>

        {/* Bottom Text */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Need help? Please contact our support team.
        </p>

      </div>
    </div>
  );
};

export default UnauthorizedPage;
