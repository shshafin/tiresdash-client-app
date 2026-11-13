"use client";

import { IInput } from "@/src/types";
import { Input } from "@heroui/input";
import React from "react";
import { useFormContext } from "react-hook-form";

// ইন্টারফেস ক্লিন করা হয়েছে এবং placeholder অ্যাড করা হয়েছে
interface IProps extends IInput {
  rules?: any; // React Hook Form validation rules
  placeholder?: string; // Optional placeholder
}

export default function FXInput({
  variant = "bordered",
  size = "md",
  required = false,
  type = "text",
  label,
  name,
  isClearable = true,
  defaultValue = "",
  placeholder = "", // Default value empty string
  rules,
}: IProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  // এরর মেসেজ হ্যান্ডলিং
  const errorMessage = errors?.[name]?.message as string | undefined;

  return (
    <div className="flex flex-col gap-1 w-full">
      <Input
        {...register(name, rules)}
        variant={variant}
        size={size}
        required={required}
        type={type}
        label={label}
        placeholder={placeholder} // প্লেসহোল্ডার প্রপ পাস করা হলো
        isClearable={isClearable}
        isInvalid={!!errorMessage}
        errorMessage={errorMessage}
        defaultValue={defaultValue}
        // UI আরও সুন্দর করতে কিছু এক্সট্রা ক্লাস (ঐচ্ছিক)
        classNames={{
          label:
            "text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400",
          input: "text-sm",
          inputWrapper:
            "rounded-xl border-gray-200 dark:border-gray-800 hover:border-orange-500 dark:hover:border-orange-500 transition-colors",
        }}
      />
    </div>
  );
}
