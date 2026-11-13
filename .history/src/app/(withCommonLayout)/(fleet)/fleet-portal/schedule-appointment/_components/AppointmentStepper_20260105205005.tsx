"use client";

import React from "react";
import { Check } from "lucide-react";

interface StepperProps {
  currentStep: number;
}

const AppointmentStepper = ({ currentStep }: StepperProps) => {
  const steps = [
    { id: 1, label: "Units", description: "Select Vehicles" },
    { id: 2, label: "Services", description: "Selection & Logistics" },
    { id: 3, label: "Deploy", description: "Finalize & Submit" },
  ];

  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        {/* কানেক্টিং লাইন */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 dark:bg-gray-800 -translate-y-1/2 z-0" />

        {steps.map((step, index) => {
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;

          return (
            <div
              key={step.id}
              className="relative z-10 flex flex-col items-center group">
              {/* স্টেপ সার্কেল */}
              <div
                className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                  isActive
                    ? "bg-white dark:bg-[#0f1115] border-rose-600 shadow-lg shadow-rose-600/20 scale-110"
                    : isCompleted
                      ? "bg-rose-600 border-rose-600 text-white"
                      : "bg-white dark:bg-[#0f1115] border-gray-100 dark:border-gray-800 text-gray-400"
                }`}>
                {isCompleted ? (
                  <Check
                    size={20}
                    strokeWidth={3}
                  />
                ) : (
                  <span
                    className={`text-xs font-black italic ${isActive ? "text-rose-600" : ""}`}>
                    0{step.id}
                  </span>
                )}
              </div>

              {/* টেক্সট লেবেল (মোবাইলে হাইড থাকতে পারে বা ছোট হতে পারে) */}
              <div className="mt-3 text-center">
                <p
                  className={`text-[10px] md:text-xs font-black uppercase italic tracking-tighter transition-colors ${
                    isActive ? "text-rose-600" : "text-gray-400"
                  }`}>
                  {step.label}
                </p>
                <p className="hidden md:block text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-0.5 opacity-60">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}

        {/* অ্যাকটিভ প্রগ্রেস লাইন (অ্যানিমেটেড) */}
        <div
          className="absolute top-1/2 left-0 h-0.5 bg-rose-600 -translate-y-1/2 transition-all duration-500 z-0"
          style={{
            width: `${((currentStep - 1) / (steps.length - 1)) * 100}%`,
          }}
        />
      </div>
    </div>
  );
};

export default AppointmentStepper;
