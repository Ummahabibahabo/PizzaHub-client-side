"use client";
import { getUserDetails } from "@/lib/actions/user";
import { authClient } from "@/lib/auth-client";
import { Pizza, X, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-toastify";

const SigninPage = () => {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  // Redirect according to user role
  const handleRoleRedirect = (role?: string) => {
    if (role === "admin") {
      router.push("/dashboard/admin/overview");
    } else if (role === "vendor") {
      router.push("/dashboard/vendor/overview");
    } else if (role === "customer") {
      router.push("/dashboard/customer/Overview");
    } else {
      router.push("/signIn");
    }
  };
  // user blocked check
  const handleUserBlockCheck = async (userId: string) => {
    const userData = await getUserDetails(userId);
    if (userData?.isBlocked === true) {
      await authClient.signOut();

      toast.error("Admin has blocked your account!");

      return false;
    }

    return true;
  };
  // Credential Login
  const handleSignInBtn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const currentUser = Object.fromEntries(formData.entries()) as {
      email: string;
      password: string;
    };

    const { error } = await authClient.signIn.email({
      email: currentUser.email,
      password: currentUser.password,
    });

    if (error) {
      console.log(error);
      toast.error(error.message);
      return;
    }

    // Get logged-in user information
    const { data: session, error: sessionError } =
      await authClient.getSession();

    if (sessionError || !session?.user) {
      toast.error("Unable to get user information");
      return;
    }
    // Check blocked status
    const isAllowed = await handleUserBlockCheck(session.user.id);

    if (!isAllowed) {
      return;
    }

    const role = (session.user as typeof session.user & { role?: string }).role;

    toast.success("Successfully logged in!");

    handleRoleRedirect(role);
  };

  // Close Button
  const handleClose = () => {
    router.push("/");
  };

  // Show / Hide Password
  const handlePassword = () => {
    setShowPassword(!showPassword);
  };

  // Google Login
  const handleGoogleBtn = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/auth/redirect",
    });

    if (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4 py-10 dark:bg-[#171717]">
      {/* Signin Card */}
      <form
        onSubmit={handleSignInBtn}
        className="relative w-full max-w-md rounded-2xl bg-[#FBFAF3] p-6 shadow-2xl dark:border dark:border-gray-700 dark:bg-[#242424] sm:p-8"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-7 top-7 text-[#554D46] transition hover:text-[#A53A37] dark:text-gray-400 dark:hover:text-red-400"
        >
          <X size={21} />
        </button>

        {/* Logo */}
        <div className="mb-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A53A37] shadow-sm">
            <Pizza size={26} className="text-white" strokeWidth={2} />
          </div>
        </div>

        {/* Heading */}
        <div className="mb-6">
          <h2 className="font-serif text-3xl text-[#302923] dark:text-white sm:text-[34px]">
            Login
          </h2>

          <p className="mt-2 text-sm text-[#82766C] dark:text-gray-400">
            Welcome back to PizzaHub.
          </p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="mb-2 block text-sm font-semibold text-[#554D46] dark:text-gray-300">
            Email address
          </label>

          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            required
            className="h-11 w-full rounded-lg border border-[#E8E2D8] bg-white px-3 text-[#302923] outline-none transition placeholder:text-[#A69D95] focus:border-[#A53A37] dark:border-gray-600 dark:bg-[#303030] dark:text-white dark:placeholder:text-gray-500 dark:focus:border-red-400"
          />
        </div>

        {/* Password */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-[#554D46] dark:text-gray-300">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              required
              className="h-11 w-full rounded-lg border border-[#E8E2D8] bg-white px-3 pr-11 text-[#302923] outline-none transition placeholder:text-[#A69D95] focus:border-[#A53A37] dark:border-gray-600 dark:bg-[#303030] dark:text-white dark:placeholder:text-gray-500 dark:focus:border-red-400"
            />

            {/* Show / Hide Button */}
            <button
              type="button"
              onClick={handlePassword}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#82766C] transition hover:text-[#A53A37] dark:text-gray-400 dark:hover:text-red-400"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <Eye size={19} /> : <EyeOff size={19} />}
            </button>
          </div>
        </div>

        {/* Signin Button */}
        <button
          type="submit"
          className="h-11 w-full rounded-lg bg-[#C83D3D] text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#A53A37]"
        >
          Sign In <span className="ml-2">→</span>
        </button>

        {/* Divider */}
        <div className="my-5 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#E8E2D8] dark:bg-gray-700"></div>

          <span className="text-xs font-medium text-[#A69D95] dark:text-gray-500">
            OR
          </span>

          <div className="h-px flex-1 bg-[#E8E2D8] dark:bg-gray-700"></div>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleBtn}
          type="button"
          className="flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-[#E8E2D8] bg-white text-sm font-semibold text-[#554D46] transition-all duration-300 hover:bg-[#F8F5EF] dark:border-gray-600 dark:bg-[#303030] dark:text-gray-200 dark:hover:bg-[#383838]"
        >
          <FcGoogle size={21} />
          Continue with Google
        </button>

        {/* Signup Link */}
        <p className="mt-5 text-center text-xs text-[#82766C] dark:text-gray-400">
          Don't have an account?{" "}
          <Link
            href="/signUp"
            className="font-semibold text-[#A53A37] hover:underline dark:text-red-400"
          >
            Sign up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SigninPage;
