"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { ShieldCheck, Mail, Lock, ChevronRight, Building2 } from "lucide-react";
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
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0c10] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        {/* 🏁 Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 mb-6 border border-rose-500/20">
            <Building2 size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">
              Enterprise Access
            </span>
          </div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Fleet <span className="text-rose-600">Portal</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 font-medium italic">
            Authorized Personnel Only. Secure Authorization Required.
          </p>
        </div>

        <Card className="rounded-[40px] border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] shadow-2xl p-4">
          <CardBody className="p-8">
            <FXForm
              onSubmit={onSubmit}
              resolver={zodResolver(loginSchema)}
              defaultValues={{ email: "", password: "" }}>
              <div className="space-y-6">
                <FXInput
                  name="email"
                  label="Business Email"
                  type="email"
                  placeholder="name@company.com"
                  // startContent={<Mail className="text-gray-400" size={18} />}
                />

                <div className="space-y-2">
                  <FXInput
                    name="password"
                    label="Access Password"
                    type="password"
                    placeholder="••••••••"
                    // startContent={<Lock className="text-gray-400" size={18} />}
                  />
                  <div className="flex justify-end px-1">
                    <Link
                      href="/fleet-portal/forgot-password"
                      size="sm"
                      className="text-[10px] font-bold uppercase text-rose-600 hover:underline">
                      Lost Key?
                    </Link>
                  </div>
                </div>

                <Button
                  type="submit"
                  color="danger"
                  size="lg"
                  isLoading={isPending}
                  className="w-full h-14 rounded-2xl font-black uppercase italic tracking-[0.2em] text-md shadow-xl shadow-rose-600/30 mt-4"
                  endContent={<ChevronRight size={18} />}>
                  Authorize Access
                </Button>
              </div>
            </FXForm>
          </CardBody>
        </Card>

        {/* 🛡️ Footer Note */}
        <div className="mt-8 text-center space-y-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">
            Don't have a manifest?{" "}
            <Link
              href="/fleet-portal/register"
              className="text-rose-600 hover:underline">
              Register Fleet
            </Link>
          </p>
          <div className="flex items-center justify-center gap-2 text-gray-400 opacity-50">
            <ShieldCheck size={14} />
            <span className="text-[9px] font-black uppercase tracking-widest">
              Encrypted Session
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FleetLoginPage;
