"use client";

import React, { useState } from "react";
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

  return (
    <div className="max-w-5xl mx-auto space-y-8 p-4 md:p-0">
      {/* হেডার সেকশন */}
      <div className="bg-white dark:bg-[#0f1115] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm">
        <h1 className="text-3xl font-black italic uppercase tracking-tighter italic">
          Schedule <span className="text-rose-600">Service</span>
        </h1>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">
          Fleet Manifest Deployment
        </p>
      </div>

      {/* স্টেপার ইন্ডিকেটর */}
      <AppointmentStepper currentStep={step} />

      {/* ডাইনামিক স্টেপ রেন্ডারিং */}
      <div className="min-h-[400px]">
        {step === 1 && (
          <VehicleSelection
            selectedVehicles={formData.vehicles}
            setFormData={setFormData}
            nextStep={() => setStep(2)}
          />
        )}
        {step === 2 && (
          <ServiceSelection
            formData={formData}
            setFormData={setFormData}
            nextStep={() => setStep(3)}
            prevStep={() => setStep(1)}
          />
        )}
        {step === 3 && (
          <BookingSummary
            formData={formData}
            setFormData={setFormData}
            prevStep={() => setStep(2)}
          />
        )}
      </div>
    </div>
  );
};

export default ScheduleAppointmentPage;
