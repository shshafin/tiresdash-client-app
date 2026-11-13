"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import {
  Building2,
  User,
  Truck,
  ChevronRight,
  ShieldCheck,
  Info,
} from "lucide-react";
import { useFleetRegistration } from "@/src/hooks/fleet.hook";
import FXForm from "@/src/components/form/FXForm";
import FXInput from "@/src/components/form/FXInput";
import FXSelect from "@/src/components/form/FXSelect";
import FXTextArea from "@/src/components/form/FXTextArea";
import { Checkbox } from "@heroui/checkbox";
import { useFormContext } from "react-hook-form";
import { fleetRegistrationSchema } from "@/src/schemas/fleet-register.schema";

// ✅ Internal Checkbox Wrapper to keep it inside Form Context
const FXCheckbox = ({ name, label }: { name: string; label: string }) => {
  const { register } = useFormContext();
  return (
    <Checkbox
      {...register(name)}
      color="danger"
      radius="sm">
      <span className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
        {label}
      </span>
    </Checkbox>
  );
};

const FleetRegisterPage = () => {
  const { mutate: registerFleet, isPending } = useFleetRegistration();

  const onSubmit = (data: any) => {
    // Convert number strings to actual numbers if backend strictly needs them
    const formattedData = {
      ...data,
      numberOFvehicles: String(data.numberOFvehicles), // Based on your schema validator
    };
    registerFleet(formattedData);
  };

  const fleetProgramOptions = [
    { key: "Fleet Sales Specialist", label: "Fleet Sales Specialist" },
    { key: "Store", label: "Store" },
    { key: "Website", label: "Website" },
    { key: "Other", label: "Other" },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#0a0c10] py-16 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 🏁 Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 mb-4 border border-rose-500/20">
            <ShieldCheck size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">
              Enterprise Enrollment
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Fleet <span className="text-rose-600">Portal</span> Application
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 font-medium italic">
            Complete the manifest below to synchronize your business with
            TiresDash.
          </p>
        </div>

        <FXForm
          onSubmit={onSubmit}
          resolver={zodResolver(fleetRegistrationSchema)}
          defaultValues={{
            moreLocation: false,
            centralLocation: false,
            preferredLocation: false,
            additionalServices: [],
          }}>
          <div className="space-y-10">
            {/* 🏢 Section 1: Business Profile */}
            <Card className="rounded-[40px] border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] shadow-sm overflow-hidden">
              <div className="bg-gray-50 dark:bg-slate-900/50 p-6 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                <Building2
                  className="text-rose-600"
                  size={22}
                />
                <h2 className="text-lg font-black uppercase italic tracking-tight">
                  Business Intelligence
                </h2>
              </div>
              <CardBody className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <FXInput
                  name="buisnessName"
                  label="Legal Business Name"
                  placeholder="e.g. Fast & Reliable Logistics"
                />
                <div className="grid grid-cols-2 gap-4">
                  <FXInput
                    name="city"
                    label="City"
                  />
                  <FXInput
                    name="state"
                    label="State"
                  />
                </div>
                <FXInput
                  name="numberOfbuisnessYear"
                  label="Years In Operation"
                  type="number"
                />
                <FXInput
                  name="numberOFvehicles"
                  label="Total Fleet Units"
                  placeholder="Min. 5 units required"
                  type="number"
                />
              </CardBody>
            </Card>

            {/* 👤 Section 2: Command Personnel */}
            <Card className="rounded-[40px] border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] shadow-sm overflow-hidden">
              <div className="bg-gray-50 dark:bg-slate-900/50 p-6 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                <User
                  className="text-rose-600"
                  size={22}
                />
                <h2 className="text-lg font-black uppercase italic tracking-tight">
                  Primary Personnel
                </h2>
              </div>
              <CardBody className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FXInput
                    name="firstName"
                    label="First Name"
                  />
                  <FXInput
                    name="lastName"
                    label="Last Name"
                  />
                  <FXInput
                    name="title"
                    label="Personnel Title"
                    placeholder="e.g. Operations Director"
                  />
                  <FXInput
                    name="phone"
                    label="Comm Signal (Phone)"
                  />
                  <FXInput
                    name="email"
                    label="Access Email"
                    type="email"
                  />
                  <FXInput
                    name="password"
                    label="Access Password"
                    type="password"
                  />
                </div>
              </CardBody>
            </Card>

            {/* ⚙️ Section 3: Operational Requirements */}
            <Card className="rounded-[40px] border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] shadow-sm overflow-hidden">
              <div className="bg-gray-50 dark:bg-slate-900/50 p-6 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                <Truck
                  className="text-rose-600"
                  size={22}
                />
                <h2 className="text-lg font-black uppercase italic tracking-tight">
                  Program Deployment
                </h2>
              </div>
              <CardBody className="p-8 space-y-8">
                <FXSelect
                  name="fleetProgram"
                  label="Discovery Source"
                  options={fleetProgramOptions}
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 bg-gray-50 dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800">
                  <FXCheckbox
                    name="moreLocation"
                    label="Multi-Location"
                  />
                  <FXCheckbox
                    name="centralLocation"
                    label="Central Hub"
                  />
                  <FXCheckbox
                    name="preferredLocation"
                    label="Preferred Billing"
                  />
                </div>

                <FXTextArea
                  name="AdditionalComments"
                  label="Operational Notes / Additional Comments"
                />
              </CardBody>
            </Card>

            {/* 🛡️ Consent & Submit */}
            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/20 rounded-3xl">
                <Info
                  className="text-amber-600 shrink-0 mt-1"
                  size={18}
                />
                <p className="text-[10px] font-bold text-amber-800 dark:text-amber-500 uppercase leading-relaxed italic">
                  By submitting this application, you verify that your fleet
                  consists of 5 or more units and acknowledge that TiresDash
                  Admin must approve your enterprise credentials before account
                  activation.
                </p>
              </div>

              <Button
                type="submit"
                color="danger"
                size="lg"
                isLoading={isPending}
                className="w-full h-16 rounded-[24px] font-black uppercase italic tracking-[0.2em] text-lg shadow-2xl shadow-rose-600/30"
                endContent={<ChevronRight size={20} />}>
                Deploy Fleet Account
              </Button>
            </div>
          </div>
        </FXForm>

        {/* Footer Link */}
        <div className="mt-12 text-center">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest italic">
            Already have a fleet manifest?{" "}
            <span className="text-rose-600 cursor-pointer hover:underline">
              Secure Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default FleetRegisterPage;
