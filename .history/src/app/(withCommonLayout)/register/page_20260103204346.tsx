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
      {/* Background Glow */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl z-10">
        <div className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 shadow-2xl rounded-[32px] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Left Side: Info */}
            <div className="hidden lg:flex lg:col-span-2 bg-gradient-to-br from-gray-900 to-black p-12 flex-col justify-between text-white relative">
              <div className="relative z-10">
                <div className="bg-orange-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-600/20">
                  <UserPlus
                    size={24}
                    className="text-white"
                  />
                </div>
                <h2 className="text-3xl font-black italic uppercase leading-tight tracking-tighter">
                  Secure <br /> Registration
                </h2>
                <p className="mt-4 text-gray-400 font-medium">
                  Join TiresDash for premium tire services and seamless account
                  management.
                </p>
              </div>

              <div className="space-y-4 relative z-10">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-orange-500 italic">
                  <ShieldCheck size={14} /> Encrypted & Secure
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:col-span-3 p-8 sm:p-10">
              <div className="mb-8">
                <h3 className="text-2xl font-black italic uppercase tracking-tight dark:text-white">
                  Create Your Account
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Please provide your details below.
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
                  />
                  <FXInput
                    name="lastName"
                    label="Last Name"
                    placeholder="e.g. Smith"
                  />
                  <FXInput
                    name="email"
                    label="Email Address"
                    type="email"
                    placeholder="john.smith@mail.com"
                  />
                  <FXInput
                    name="phone"
                    label="Phone Number"
                    placeholder="(555) 000-0000"
                  />
                  <FXInput
                    name="addressLine1"
                    label="Address Line 1"
                    placeholder="Street address or P.O. box"
                  />
                  <FXInput
                    name="addressLine2"
                    label="Address Line 2"
                    placeholder="Apt, suite, unit, building, floor"
                  />
                  <FXInput
                    name="city"
                    label="City"
                    placeholder="e.g. New York"
                  />
                  <FXInput
                    name="state"
                    label="State / Province"
                    placeholder="e.g. NY"
                  />
                  <FXInput
                    name="zipCode"
                    label="ZIP / Postal Code"
                    placeholder="e.g. 10001"
                  />
                  <FXInput
                    name="country"
                    label="Country"
                    placeholder="e.g. United States"
                  />
                </div>

                <div className="mt-4">
                  <FXInput
                    name="password"
                    label="Password"
                    type="password"
                    placeholder="Min. 8 characters"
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
                  className="mt-8 w-full h-14 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-black italic uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                  type="submit">
                  {isPending ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      Create Account <ArrowRight size={20} />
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
