"use client";

import React, { useState, useEffect } from "react";
import AppointmentStepper from "./_components/AppointmentStepper";
import VehicleSelection from "./_components/VehicleSelection";
import ServiceSelection from "./_components/ServiceSelection";
import BookingSummary from "./_components/BookingSummary";

const ScheduleAppointmentPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    vehicles: [], // Selected vehicle IDs
    services: [], // Selected service IDs
    date: "",
    time: "",
    address: "",
    poNumber: "",
    notes: "",
    files: [],
  });

  // 🚀 সিনিয়র টিপ: স্টেপ চেঞ্জ হলে স্ক্রিন যেন অটোমেটিক টপে চলে যায়
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-4 md:p-6 pb-20">
      {/* 🏎️ Header Section */}
      <div className="bg-white dark:bg-[#0f1115] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Schedule <span className="text-rose-600">Service</span>
          </h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-3 italic">
            Fleet Manifest Deployment • Step 0{step} of 03
          </p>
        </div>
        {/* ব্যাকগ্রাউন্ডে একটা হালকা ওয়াটারমার্ক লুক */}
        <div className="absolute -right-10 -bottom-10 opacity-5 dark:opacity-[0.02] pointer-events-none">
          <h1 className="text-9xl font-black italic uppercase">TiresDash</h1>
        </div>
      </div>

      {/* 🚥 Stepper Indicator */}
      <div className="px-4">
        <AppointmentStepper currentStep={step} />
      </div>

      {/* 🔄 Dynamic Step Rendering with Animation Container */}
      <div className="min-h-[500px] transition-all duration-500 ease-in-out">
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <VehicleSelection
              selectedVehicles={formData.vehicles}
              setFormData={setFormData}
              nextStep={() => setStep(2)}
            />
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <ServiceSelection
              formData={formData}
              setFormData={setFormData}
              nextStep={() => setStep(3)}
              prevStep={() => setStep(1)}
            />
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <BookingSummary
              formData={formData}
              setFormData={setFormData}
              prevStep={() => setStep(2)}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default ScheduleAppointmentPage;
