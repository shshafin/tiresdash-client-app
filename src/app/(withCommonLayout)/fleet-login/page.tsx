"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { ShieldCheck, ChevronRight, Building2 } from "lucide-react";
import { z } from "zod";
import Link from "next/link";

import FXForm from "@/src/components/form/FXForm";
import FXInput from "@/src/components/form/FXInput";
import { useFleetLogin } from "@/src/hooks/fleetAuth.hook";

// ✅ ফ্লিট লগইন স্কিমা
const loginSchema = z.object({
  email: z.string().email("Please enter a valid business email"),
  password: z.string().min(6, "Security key must be at least 6 characters"),
});

const FleetLoginPage = () => {
  const { mutate: loginFleet, isPending } = useFleetLogin();

  const onSubmit = (data: any) => {
    loginFleet(data);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0c10] flex items-center justify-center py-8 px-4 sm:px-6">
      <div className="w-full max-w-[400px]">
        {/* 🏁 Header - Responsive text sizes */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 mb-4 sm:mb-6 border border-rose-500/20">
            <Building2
              size={12}
              className="sm:size-[14px]"
            />
            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] italic">
              Enterprise Access
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Fleet <span className="text-rose-600">Portal</span>
          </h1>
          <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 mt-3 sm:mt-4 font-medium italic px-4">
            Authorized Personnel Only. <br className="sm:hidden" /> Secure
            Authorization Required.
          </p>
        </div>

        {/* 💳 Login Card - Reduced padding on mobile */}
        <Card className="rounded-[30px] sm:rounded-[40px] border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] shadow-xl sm:shadow-2xl">
          <CardBody className="p-6 sm:p-8">
            <FXForm
              onSubmit={onSubmit}
              resolver={zodResolver(loginSchema)}
              defaultValues={{ email: "", password: "" }}>
              <div className="space-y-4 sm:space-y-6">
                <FXInput
                  name="email"
                  label="Business Email"
                  type="email"
                  placeholder="name@company.com"
                />

                <div className="space-y-2">
                  <FXInput
                    name="password"
                    label="Access Password"
                    type="password"
                    placeholder="••••••••"
                  />
                  <div className="flex justify-end px-1">
                    <Link
                      href="/fleet-portal/forgot-password"
                      className="text-[9px] sm:text-[10px] font-bold uppercase text-rose-600 hover:underline">
                      Lost Key?
                    </Link>
                  </div>
                </div>

                {/* 🚀 Responsive Button */}
                <Button
                  type="submit"
                  color="danger"
                  isLoading={isPending}
                  className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl font-black uppercase italic tracking-[0.1em] sm:tracking-[0.2em] text-sm sm:text-md shadow-lg shadow-rose-600/20 mt-2"
                  endContent={
                    <ChevronRight
                      size={16}
                      className="hidden sm:block"
                    />
                  }>
                  Authorize Access
                </Button>
              </div>
            </FXForm>
          </CardBody>
        </Card>

        {/* 🛡️ Footer Note */}
        <div className="mt-6 sm:mt-8 text-center space-y-3 sm:space-y-4">
          <p className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">
            Don't have a manifest?{" "}
            <Link
              href="/fleet-portal/register"
              className="text-rose-600 hover:underline">
              Register Fleet
            </Link>
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-400 opacity-40">
            <ShieldCheck size={12} />
            <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest">
              Encrypted Session
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FleetLoginPage;
