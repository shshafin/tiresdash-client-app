"use client";

import FXForm from "@/src/components/form/FXForm";
import FXInput from "@/src/components/form/FXInput";
import { useUser } from "@/src/context/user.provider";
import loginValidationSchema from "@/src/schemas/login.schema";
import setAccessToken from "@/src/server-cookie/SetAccessToken";
import { Button } from "@heroui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { FieldValues, SubmitHandler } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import {
  LogIn,
  ArrowRight,
  Loader2,
  AlertCircle,
  Zap,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";

const LoginPage = () => {
  const router = useRouter();
  const { setUser } = useUser();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const [isPending, setIsPending] = useState(false);
  const [customError, setCustomError] = useState<string | null>(null);

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    setIsPending(true);
    setCustomError(null);

    try {
      const response = await fetch("http://localhost:5000/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // ✅ তোর অরিজিনাল কুকি আর ইউজার সেট লজিক
        await setAccessToken(result.data.accessToken, "accessToken");
        await setAccessToken(result.data.refreshToken, "refreshToken");
        setUser(result.data.user);

        toast.success("Login successful!", { id: "login-success" });
        router.push(redirect || "/");
      } else {
        setCustomError(result.message || "Login failed!");
      }
    } catch (error) {
      setCustomError("Something went wrong! Please check your connection.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center py-12 px-4 bg-slate-50 dark:bg-[#08090a] overflow-hidden font-sans">
      {/* 🏎️ Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-orange-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[20%] w-[300px] h-[300px] bg-rose-600/10 rounded-full blur-[100px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-4xl z-10">
        <div className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 shadow-2xl rounded-[32px] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Left Side: Performance Branding */}
            <div className="hidden lg:flex lg:col-span-2 bg-gradient-to-br from-gray-900 to-black p-12 flex-col justify-between text-white relative">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Zap size={200} />
              </div>
              <div className="relative z-10">
                <div className="bg-orange-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-600/20">
                  <LogIn size={24} />
                </div>
                <h2 className="text-3xl font-black italic uppercase leading-tight tracking-tighter italic">
                  Ready to <br /> Roll?
                </h2>
                <p className="mt-4 text-gray-400 font-medium italic text-sm">
                  Log in to manage your vehicles and access pro-grade tire
                  tools.
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-orange-500 italic">
                <ShieldCheck size={14} /> Secure Access
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="lg:col-span-3 p-8 sm:p-12">
              <div className="mb-8">
                <h3 className="text-2xl font-black italic uppercase tracking-tight dark:text-white">
                  Sign In
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Welcome Back! Let&lsquo;s Get Started
                </p>
              </div>

              <AnimatePresence mode="wait">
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
                      <p className="font-black uppercase italic text-[10px] mb-0.5 tracking-widest">
                        Login Error
                      </p>
                      <p className="font-medium">{customError}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <FXForm
                onSubmit={onSubmit}
                resolver={zodResolver(loginValidationSchema)}>
                <div className="space-y-4">
                  <FXInput
                    name="email"
                    label="Email"
                    type="email"
                    placeholder="john@example.com"
                    required={true}
                    isClearable={true}
                  />

                  <div className="space-y-2">
                    <FXInput
                      name="password"
                      label="Password"
                      type="password"
                      placeholder="••••••••"
                      required={true}
                    />
                    <div className="flex justify-end">
                      <Link
                        href="/forgot-password"
                        className="text-[10px] font-black uppercase italic text-gray-400 hover:text-orange-500 transition-colors tracking-widest">
                        Forgot Password?
                      </Link>
                    </div>
                  </div>
                </div>

                <Button
                  disabled={isPending}
                  className="mt-8 w-full h-14 bg-orange-600 hover:bg-orange-700 text-white rounded-2xl font-black italic uppercase tracking-widest shadow-xl shadow-orange-600/30 transition-all flex items-center justify-center gap-2"
                  type="submit">
                  {isPending ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <>
                      Login <ArrowRight size={20} />
                    </>
                  )}
                </Button>
              </FXForm>

              <div className="mt-8 text-center text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 italic">
                Don&lsquo;t have an account?{" "}
                <Link
                  href="/register"
                  className="text-orange-600 hover:text-rose-600 transition-colors">
                  Register
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
