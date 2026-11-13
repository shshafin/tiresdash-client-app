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
import { motion } from "framer-motion"; // অ্যানিমেশনের জন্য
import { Zap, UserPlus, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner"; // এরর দেখানোর জন্য বেস্ট

const RegisterPage = () => {
  const {
    mutate: handleUserRegistration,
    isPending,
    isSuccess,
    error,
  } = useUserRegistration();

  const router = useRouter();

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    const userData = {
      ...data,
      profilePhoto:
        "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_960_720.png",
    };
    handleUserRegistration(userData);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Account created successfully! Welcome to the track.");
      router.push("/login");
    }
    if (error) {
      toast.error(error.message || "Registration failed. Check your data.");
    }
  }, [isSuccess, error, router]);

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 bg-slate-50 dark:bg-[#08090a] overflow-hidden">
      {/* 🏎️ Background Decorative Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-rose-600/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl z-10">
        <div className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 shadow-2xl rounded-[32px] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Left Side: Info (Hidden on Mobile) */}
            <div className="hidden lg:flex lg:col-span-2 bg-gradient-to-br from-orange-600 to-rose-700 p-12 flex-col justify-between text-white relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Zap size={200} />
              </div>
              <div>
                <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                  <UserPlus
                    size={24}
                    className="text-white"
                  />
                </div>
                <h2 className="text-3xl font-black italic uppercase leading-tight">
                  Join the <br /> Performance <br /> Revolution
                </h2>
                <p className="mt-4 text-orange-100 font-medium">
                  Get exclusive access to track-ready tires, fleet management,
                  and hot deals.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm font-bold italic uppercase">
                  <div className="w-8 h-[2px] bg-yellow-400" />
                  TiresDash Official
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:col-span-3 p-8 sm:p-12">
              <div className="mb-8">
                <h3 className="text-2xl font-black italic uppercase tracking-tight dark:text-white">
                  Create Account
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Fill in the details to get started.
                </p>
              </div>

              <FXForm
                onSubmit={onSubmit}
                resolver={zodResolver(registerSchema)}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                  <FXInput
                    name="firstName"
                    label="First Name"
                    placeholder="John"
                  />
                  <FXInput
                    name="lastName"
                    label="Last Name"
                    placeholder="Doe"
                  />
                  <FXInput
                    name="email"
                    label="Email Address"
                    type="email"
                    placeholder="john@example.com"
                  />
                  <FXInput
                    name="phone"
                    label="Phone Number"
                    placeholder="017..."
                  />
                  <FXInput
                    name="addressLine1"
                    label="Address Line 1"
                    placeholder="House, Road..."
                  />
                  <FXInput
                    name="city"
                    label="City"
                    placeholder="Dhaka"
                  />
                  <FXInput
                    name="zipCode"
                    label="ZIP Code"
                    placeholder="1200"
                  />
                  <FXInput
                    name="country"
                    label="Country"
                    placeholder="Bangladesh"
                  />
                </div>

                <div className="mt-4">
                  <FXInput
                    name="password"
                    label="Secure Password"
                    type="password"
                    placeholder="••••••••"
                  />
                </div>

                {/* ⚠️ Warning box if error exists */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center gap-3 text-red-600 dark:text-red-400 text-sm">
                    <AlertCircle size={18} />
                    <p className="font-medium">{error.message}</p>
                  </motion.div>
                )}

                <Button
                  disabled={isPending}
                  className="mt-8 w-full h-14 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-black italic uppercase tracking-widest shadow-xl shadow-orange-600/20 transition-all flex items-center justify-center gap-2"
                  type="submit">
                  {isPending ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      Start Your Engine <ArrowRight size={20} />
                    </>
                  )}
                </Button>
              </FXForm>

              <div className="mt-8 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                Already part of the fleet?{" "}
                <Link
                  href="/login"
                  className="text-orange-600 font-bold hover:underline">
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
