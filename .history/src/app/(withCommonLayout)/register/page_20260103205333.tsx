"use client";

import FXForm from "@/src/components/form/FXForm";
import FXInput from "@/src/components/form/FXInput";
import { useUserRegistration } from "@/src/hooks/auth.hook";
import { Button } from "@heroui/button";
import Link from "next/link";
import { FieldValues, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/src/schemas/register.schema";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  UserPlus,
  ArrowRight,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Zap,
  Info,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const RegisterPage = () => {
  const {
    mutate: handleUserRegistration,
    isPending,
    isSuccess,
    error: serverError,
  } = useUserRegistration();

  const router = useRouter();
  const [customError, setCustomError] = useState<string | null>(null);

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    setCustomError(null); // নতুন সাবমিটের আগে আগের এরর ক্লিয়ার করা
    const userData = {
      ...data,
      profilePhoto:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    };
    handleUserRegistration(userData);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Account created successfully!");
      router.push("/login");
    }

    if (serverError) {
      const axiosError = serverError as any;

      // ব্যাকএন্ডের ApiError থেকে আসা মেসেজ খুঁজে বের করা
      const backendMessage =
        axiosError?.response?.data?.message ||
        axiosError?.response?.data?.errorMessages?.[0]?.message ||
        axiosError?.message;

      // console.log(backendMessage);

      let userFriendlyMessage = "Registration failed. Please try again.";

      if (backendMessage) {
        // যদি মেসেজ "User already exists" হয়, তবে সেটাকে আরও ইউজার ফ্রেন্ডলি করা
        if (
          backendMessage.toLowerCase().includes("exists") ||
          backendMessage.toLowerCase().includes("duplicate")
        ) {
          userFriendlyMessage =
            "This email is already registered. Please login or use a different email.";
        } else {
          userFriendlyMessage = backendMessage;
        }
      }

      setCustomError(userFriendlyMessage);
      toast.error(userFriendlyMessage, {
        duration: 5000, // ৫ সেকেন্ড থাকবে যাতে ইউজার পড়তে পারে
      });
    }
  }, [isSuccess, serverError, router]);

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 bg-slate-50 dark:bg-[#08090a] overflow-hidden font-sans">
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-rose-600/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl z-10">
        <div className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 shadow-2xl rounded-[32px] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Left Side: Sporty Branding */}
            <div className="hidden lg:flex lg:col-span-2 bg-gradient-to-br from-orange-600 to-rose-700 p-12 flex-col justify-between text-white relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Zap size={200} />
              </div>
              <div className="relative z-10">
                <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                  <UserPlus size={24} />
                </div>
                <h2 className="text-3xl font-black uppercase leading-tight tracking-tighter italic">
                  Get On <br /> The Track
                </h2>
                <p className="mt-4 text-orange-100 text-sm font-medium">
                  Join TiresDash for pro-grade tire services and exclusive
                  account features.
                </p>
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] italic">
                  <ShieldCheck
                    size={14}
                    className="text-yellow-400"
                  />{" "}
                  Secure Connection
                </div>
              </div>
            </div>

            {/* Right Side: Form & Errors */}
            <div className="lg:col-span-3 p-8 sm:p-10">
              <div className="mb-6">
                <h3 className="text-2xl font-black italic uppercase dark:text-white text-gray-900">
                  Create Account
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm italic">
                  Enter your details for a seamless experience.
                </p>
              </div>

              {/* 🛑 সার্ভার এরর মেসেজ বক্স */}
              <AnimatePresence>
                {customError && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 rounded-r-xl flex items-start gap-3 text-red-700 dark:text-red-400 text-sm overflow-hidden">
                    <AlertCircle
                      size={18}
                      className="shrink-0 mt-0.5"
                    />
                    <div>
                      <p className="font-black uppercase italic text-xs mb-0.5">
                        Registration Error
                      </p>
                      <p className="font-medium">{customError}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <FXForm
                onSubmit={onSubmit}
                resolver={zodResolver(registerSchema)}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                  <FXInput
                    name="firstName"
                    label="First Name"
                    placeholder="John"
                    required
                  />
                  <FXInput
                    name="lastName"
                    label="Last Name"
                    placeholder="Smith"
                    required
                  />
                  <FXInput
                    name="email"
                    label="Email"
                    type="email"
                    placeholder="john@example.com"
                    required
                  />
                  <FXInput
                    name="phone"
                    label="Phone"
                    placeholder="(555) 000-0000"
                    required
                  />
                  <FXInput
                    name="addressLine1"
                    label="Address Line 1"
                    placeholder="123 Main St"
                    required
                  />
                  <FXInput
                    name="addressLine2"
                    label="Address Line 2"
                    placeholder="Apt/Suite (Optional)"
                  />
                  <FXInput
                    name="city"
                    label="City"
                    placeholder="New York"
                    required
                  />
                  <FXInput
                    name="state"
                    label="State"
                    placeholder="NY"
                    required
                  />
                  <FXInput
                    name="zipCode"
                    label="ZIP"
                    placeholder="10001"
                    required
                  />
                  <FXInput
                    name="country"
                    label="Country"
                    placeholder="United States"
                    required
                  />
                </div>

                <div className="mt-4">
                  <FXInput
                    name="password"
                    label="Password"
                    type="password"
                    placeholder="Min. 8 characters"
                    required
                  />
                  <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1 italic">
                    <Info size={10} /> Password must be strong and secure.
                  </p>
                </div>

                <Button
                  disabled={isPending}
                  className="mt-8 w-full h-14 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-black italic uppercase tracking-widest transition-all shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2"
                  type="submit">
                  {isPending ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      Complete Setup <ArrowRight size={20} />
                    </>
                  )}
                </Button>
              </FXForm>

              <div className="mt-8 text-center text-xs font-bold text-gray-500 uppercase tracking-widest">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-orange-600 hover:text-rose-600 transition-colors">
                  Login Here
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
