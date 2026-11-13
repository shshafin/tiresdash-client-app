"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { Checkbox } from "@heroui/checkbox";
import {
  Building2,
  User,
  Truck,
  ChevronRight,
  ShieldCheck,
  Info,
} from "lucide-react";
import { useFormContext } from "react-hook-form";

import { useFleetRegistration } from "@/src/hooks/fleet.hook";
import FXForm from "@/src/components/form/FXForm";
import FXInput from "@/src/components/form/FXInput";
import FXSelect from "@/src/components/form/FXSelect";
import FXTextArea from "@/src/components/form/FXTextArea";
import { fleetRegistrationSchema } from "@/src/schemas/fleet-register.schema";

// ✅ Boolean Checkbox (for moreLocation, centralLocation etc)
const FXBooleanCheckbox = ({
  name,
  label,
}: {
  name: string;
  label: string;
}) => {
  const { register } = useFormContext();
  return (
    <Checkbox
      {...register(name)}
      color="danger"
      radius="sm">
      <span className="text-[10px] font-black uppercase tracking-wider text-gray-600 dark:text-gray-400">
        {label}
      </span>
    </Checkbox>
  );
};

// ✅ Array Checkbox (for additionalServices)
const FXServiceCheckbox = ({
  name,
  value,
  label,
}: {
  name: string;
  value: string;
  label: string;
}) => {
  const { register } = useFormContext();
  return (
    <Checkbox
      {...register(name)}
      value={value}
      color="danger"
      radius="sm">
      <span className="text-[10px] font-black uppercase tracking-wider text-gray-600 dark:text-gray-400">
        {label}
      </span>
    </Checkbox>
  );
};

const FleetRegisterPage = () => {
  const { mutate: registerFleet, isPending } = useFleetRegistration();

  const onSubmit = (data: any) => {
    // Backend expects specific string formats for years and vehicles
    const payload = {
      ...data,
      numberOfbuisnessYear: String(data.numberOfbuisnessYear),
      numberOFvehicles: String(data.numberOFvehicles),
    };
    registerFleet(payload);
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
        {/* 🏁 Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-600 mb-4 border border-rose-500/20">
            <ShieldCheck size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] italic text-rose-600">
              Enterprise Hub
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Fleet <span className="text-rose-600">Enrollment</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 font-medium italic">
            Synchronize your vehicle assets with the TiresDash ecosystem.
          </p>
        </div>

        <FXForm
          onSubmit={onSubmit}
          resolver={zodResolver(fleetRegistrationSchema)}
          defaultValues={{
            moreLocation: false,
            centralLocation: false,
            preferredLocation: false,
            additionalServices: [], // Array initialization is key!
          }}>
          <div className="space-y-10">
            {/* 🏢 Business Intelligence */}
            <Card className="rounded-[40px] border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] shadow-sm overflow-hidden">
              <div className="bg-gray-50 dark:bg-slate-900/50 p-6 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                <Building2
                  className="text-rose-600"
                  size={22}
                />
                <h2 className="text-lg font-black uppercase italic tracking-tight">
                  Fleet Profile
                </h2>
              </div>
              <CardBody className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <FXInput
                  name="buisnessName"
                  label="Business Name"
                  placeholder="Legal Entity Name"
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
                  label="Years Active"
                  type="number"
                />
                <FXInput
                  name="numberOFvehicles"
                  label="Unit Count"
                  placeholder="Min. 5 Units"
                  type="number"
                />
              </CardBody>
            </Card>

            {/* 👤 Fleet Commander */}
            <Card className="rounded-[40px] border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] shadow-sm overflow-hidden">
              <div className="bg-gray-50 dark:bg-slate-900/50 p-6 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                <User
                  className="text-rose-600"
                  size={22}
                />
                <h2 className="text-lg font-black uppercase italic tracking-tight">
                  Primary Contact
                </h2>
              </div>
              <CardBody className="p-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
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
                  label="Job Title"
                />
                <FXInput
                  name="phone"
                  label="Phone Connection"
                />
                <FXInput
                  name="email"
                  label="Access Email"
                  type="email"
                />
                <FXInput
                  name="password"
                  label="Security Password"
                  type="password"
                />
              </CardBody>
            </Card>

            {/* 🛠️ Operations & Add-ons */}
            <Card className="rounded-[40px] border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0f1115] shadow-sm overflow-hidden">
              <div className="bg-gray-50 dark:bg-slate-900/50 p-6 border-b border-gray-100 dark:border-slate-800 flex items-center gap-3">
                <Truck
                  className="text-rose-600"
                  size={22}
                />
                <h2 className="text-lg font-black uppercase italic tracking-tight">
                  Operations Manifest
                </h2>
              </div>
              <CardBody className="p-8 space-y-8">
                <FXSelect
                  name="fleetProgram"
                  label="Discovery Program"
                  options={fleetProgramOptions}
                />

                {/* Additional Services Checklist */}
                <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest italic">
                    Operational Add-ons
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 bg-gray-50 dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800">
                    <FXServiceCheckbox
                      name="additionalServices"
                      value="Coast Fuel Savings"
                      label="Fuel Savings"
                    />
                    <FXServiceCheckbox
                      name="additionalServices"
                      value="Discount Tire Telematics by Motorq"
                      label="Telematics"
                    />
                    <FXServiceCheckbox
                      name="additionalServices"
                      value="Roadside Assistance by NSD"
                      label="Roadside Help"
                    />
                    <FXServiceCheckbox
                      name="additionalServices"
                      value="Spiffy Mobile Oil Change Service"
                      label="Mobile Oil Change"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 bg-gray-50 dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800">
                  <FXBooleanCheckbox
                    name="moreLocation"
                    label="Multi-Location"
                  />
                  <FXBooleanCheckbox
                    name="centralLocation"
                    label="Centralized"
                  />
                  <FXBooleanCheckbox
                    name="preferredLocation"
                    label="Preferred Member"
                  />
                </div>

                <FXTextArea
                  name="AdditionalComments"
                  label="Strategic Notes"
                />
              </CardBody>
            </Card>

            {/* 🚀 Submission */}
            <div className="space-y-6 pb-20">
              <div className="flex gap-4 p-6 bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/20 rounded-3xl">
                <Info
                  className="text-amber-600 shrink-0 mt-1"
                  size={18}
                />
                <p className="text-[10px] font-bold text-amber-800 dark:text-amber-500 uppercase italic leading-relaxed">
                  Verification: Submitting this application confirms you manage
                  5+ vehicles. Account status will remain{" "}
                  <span className="underline">PENDING</span> until admin
                  verification.
                </p>
              </div>

              <Button
                type="submit"
                color="danger"
                size="lg"
                isLoading={isPending}
                className="w-full h-16 rounded-[24px] font-black uppercase italic tracking-[0.2em] text-lg shadow-2xl shadow-rose-600/30"
                endContent={<ChevronRight size={20} />}>
                Launch Application
              </Button>
            </div>
          </div>
        </FXForm>
      </div>
    </div>
  );
};

export default FleetRegisterPage;
