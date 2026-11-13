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
import { motion } from "framer-motion";
import {
  UserPlus,
  ArrowRight,
  Loader2,
  AlertCircle,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useEffect } from "react";
import { toast } from "sonner";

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
      toast.success("Account created successfully!");
      router.push("/login");
    }
    if (error) {
      toast.error(error.message || "Registration failed.");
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
            {/* Left Side: Racing Theme Info */}
            <div className="hidden lg:flex lg:col-span-2 bg-gradient-to-br from-orange-600 to-rose-700 p-12 flex-col justify-between text-white relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Zap size={200} />
              </div>
              <div className="relative z-10">
                <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                  <UserPlus
                    size={24}
                    className="text-white"
                  />
                </div>
                <h2 className="text-3xl font-black italic uppercase leading-tight tracking-tighter">
                  Join the <br /> Performance <br /> Revolution
                </h2>
                <p className="mt-4 text-orange-100 font-medium">
                  Get exclusive access to premium services, account tracking,
                  and special deals.
                </p>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white italic">
                  <ShieldCheck
                    size={14}
                    className="text-yellow-400"
                  />{" "}
                  100% Secure Registration
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:col-span-3 p-8 sm:p-10">
              <div className="mb-8">
                <h3 className="text-2xl font-black italic uppercase tracking-tight dark:text-white text-gray-900">
                  Create Account
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Fill in your details to join the community.
                </p>
              </div>

              <FXForm
                onSubmit={onSubmit}
                resolver={zodResolver(registerSchema)}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                  <FXInput
                    name="firstName"
                    label="First Name"
                    placeholder="e.g. John"
                    required
                  />
                  <FXInput
                    name="lastName"
                    label="Last Name"
                    placeholder="e.g. Smith"
                    required
                  />
                  <FXInput
                    name="email"
                    label="Email Address"
                    type="email"
                    placeholder="john.smith@mail.com"
                    required
                  />
                  <FXInput
                    name="phone"
                    label="Phone Number"
                    placeholder="(555) 000-0000"
                    required
                  />
                  <FXInput
                    name="addressLine1"
                    label="Address Line 1"
                    placeholder="Street address"
                    required
                  />
                  {/* Address Line 2 is Optional */}
                  <FXInput
                    name="addressLine2"
                    label="Address Line 2"
                    placeholder="Apt, Suite, etc. (Optional)"
                  />
                  <FXInput
                    name="city"
                    label="City"
                    placeholder="e.g. New York"
                    required
                  />
                  <FXInput
                    name="state"
                    label="State"
                    placeholder="e.g. NY"
                    required
                  />
                  <FXInput
                    name="zipCode"
                    label="ZIP Code"
                    placeholder="e.g. 10001"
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
                    placeholder="At least 8 characters"
                    required
                  />
                </div>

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
                      Complete Registration <ArrowRight size={20} />
                    </>
                  )}
                </Button>
              </FXForm>

              <div className="mt-8 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-orange-600 font-bold hover:underline">
                  Login here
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
