"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useChangePassword } from "@/src/hooks/auth.hook";
import { useUser } from "@/src/context/user.provider";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import {
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface ChangePasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const ChangePasswordPage = () => {
  const { user } = useUser();
  const router = useRouter();

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordForm>();

  const { mutate: changePassword, isPending: isChangingPassword } =
    useChangePassword({
      onSuccess: () => {
        toast.success("Security updated! Password changed successfully.");
        reset();
        router.push("/profile");
      },
      onError: (error: any) => {
        toast.error(
          error?.message || "Authentication failed. Please try again."
        );
      },
    });

  const newPassword = watch("newPassword") || "";
  const confirmPassword = watch("confirmPassword") || "";

  const onSubmit = (data: ChangePasswordForm) => {
    changePassword({
      oldPassword: data.currentPassword,
      newPassword: data.newPassword,
    });
  };

  // Requirement Validation Logic
  const requirements = [
    { label: "At least 6 characters", met: newPassword.length >= 6 },
    { label: "Contains a number", met: /[0-9]/.test(newPassword) },
    {
      label: "Contains special character",
      met: /[^A-Za-z0-9]/.test(newPassword),
    },
  ];

  const allRequirementsMet = requirements.every((r) => r.met);
  const passwordsMatch =
    newPassword && confirmPassword && newPassword === confirmPassword;

  if (!user) return null; // Let the layout handle the redirect or show loading

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-10">
      {/* 🛡️ Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-orange-600 mb-1">
            <ShieldCheck size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">
              Security Shield
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Update <span className="text-orange-600">Credentials</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium italic">
            Ensure your account is protected with a high-performance password.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 📝 Form Section */}
        <div className="lg:col-span-7 bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl p-6 md:p-8">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6">
            <div className="space-y-4">
              {/* Current Password */}
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                  Identity Verification
                </p>
                <Input
                  type={showCurrent ? "text" : "password"}
                  placeholder="Current Password"
                  variant="bordered"
                  {...register("currentPassword", { required: true })}
                  startContent={
                    <Lock
                      size={18}
                      className="text-gray-400"
                    />
                  }
                  endContent={
                    <button
                      type="button"
                      onClick={() => setShowCurrent(!showCurrent)}
                      className="text-gray-400 hover:text-orange-600 transition-colors">
                      {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  }
                  classNames={{
                    inputWrapper:
                      "h-14 rounded-2xl border-gray-100 dark:border-gray-800 focus-within:!border-orange-500",
                  }}
                />
              </div>

              {/* New Password */}
              <div className="space-y-2 pt-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                  New Access Key
                </p>
                <Input
                  type={showNew ? "text" : "password"}
                  placeholder="New Strong Password"
                  variant="bordered"
                  {...register("newPassword", { required: true, minLength: 6 })}
                  startContent={
                    <Zap
                      size={18}
                      className="text-orange-600"
                    />
                  }
                  endContent={
                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="text-gray-400 hover:text-orange-600 transition-colors">
                      {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  }
                  classNames={{
                    inputWrapper:
                      "h-14 rounded-2xl border-gray-100 dark:border-gray-800 focus-within:!border-orange-500",
                  }}
                />
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                  Confirm Security Key
                </p>
                <Input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm New Password"
                  variant="bordered"
                  {...register("confirmPassword", {
                    required: true,
                    validate: (val) =>
                      val === newPassword || "Mismatch detected",
                  })}
                  startContent={
                    <CheckCircle2
                      size={18}
                      className={
                        passwordsMatch ? "text-green-500" : "text-gray-400"
                      }
                    />
                  }
                  endContent={
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="text-gray-400 hover:text-orange-600 transition-colors">
                      {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  }
                  classNames={{
                    inputWrapper:
                      "h-14 rounded-2xl border-gray-100 dark:border-gray-800 focus-within:!border-orange-500",
                  }}
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={
                isChangingPassword || !allRequirementsMet || !passwordsMatch
              }
              className="w-full h-14 bg-orange-600 hover:bg-orange-700 text-white font-black uppercase italic tracking-widest rounded-2xl shadow-xl shadow-orange-600/20 disabled:opacity-50 disabled:grayscale transition-all active:scale-95">
              {isChangingPassword ? "Verifying..." : "Update Security"}
            </Button>
          </form>
        </div>

        {/* 🛡️ Requirements Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-8 bg-gray-900 dark:bg-[#0f1115] rounded-[32px] text-white shadow-2xl relative overflow-hidden group">
            <Zap
              size={120}
              className="absolute -right-8 -bottom-8 opacity-10 -rotate-12 group-hover:scale-110 transition-transform duration-700"
            />

            <h4 className="text-lg font-black uppercase italic tracking-tight mb-6">
              Security <span className="text-orange-600">Protocol</span>
            </h4>

            <div className="space-y-4 relative z-10">
              {requirements.map((req, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 transition-colors ${req.met ? "text-green-400" : "text-gray-500"}`}>
                  {req.met ? <CheckCircle2 size={18} /> : <XCircle size={18} />}
                  <span className="text-xs font-bold uppercase tracking-wide italic">
                    {req.label}
                  </span>
                </div>
              ))}

              <div className="pt-4 border-t border-white/10 mt-4">
                <div
                  className={`flex items-center gap-3 transition-colors ${passwordsMatch ? "text-green-400" : "text-gray-500"}`}>
                  {passwordsMatch ? (
                    <CheckCircle2 size={18} />
                  ) : (
                    <XCircle size={18} />
                  )}
                  <span className="text-xs font-black uppercase tracking-wide italic">
                    Passwords Match
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-orange-600/10 border border-orange-600/20 rounded-2xl">
              <p className="text-[10px] text-orange-500 font-bold uppercase leading-relaxed italic">
                Security Tip: Avoid using common names or dates. Mix symbols and
                numbers for maximum engine protection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordPage;
