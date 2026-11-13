"use client";

import { useEffect } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/modal";
import { Button } from "@heroui/button";
import { FormProvider, Controller } from "react-hook-form";
import {
  ShieldCheck,
  UserCog,
  Building2,
  Truck,
  AlertCircle,
} from "lucide-react";

const EditUserModal = ({
  isOpen,
  onOpenChange,
  methods,
  handleSubmit,
  onSubmit,
  updateUserPending,
  selected, // renaming defaultValues to selected for clarity
}: any) => {
  const { reset, control } = methods;

  // 🚀 UI FIX: Sync verification status when modal opens
  useEffect(() => {
    if (selected && isOpen) {
      reset({
        isAdminApproved: selected.isAdminApproved,
      });
    }
  }, [selected, isOpen, reset]);

  if (!selected) return null;

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="xl"
      backdrop="blur"
      placement="center"
      classNames={{
        base: "dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 rounded-[32px] p-2",
        header: "border-b border-gray-50 dark:border-gray-800/50",
      }}>
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-600 rounded-xl shadow-lg shadow-emerald-600/20 text-white">
                <ShieldCheck
                  size={22}
                  strokeWidth={2.5}
                />
              </div>
              <div className="flex flex-col">
                <h2 className="text-xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
                  Verify <span className="text-emerald-600">Operative</span>
                </h2>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  Status Calibration
                </p>
              </div>
            </ModalHeader>

            <ModalBody className="py-8">
              {/* 🏢 Business Quick Info Summary */}
              <div className="mb-8 p-4 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Building2
                    size={16}
                    className="text-gray-400"
                  />
                  <span className="text-sm font-bold text-gray-600 dark:text-gray-300 italic uppercase">
                    {selected.buisnessName || "Individual Operative"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck
                    size={14}
                    className="text-emerald-500"
                  />
                  <span className="text-xs font-black text-emerald-600">
                    {selected.numberOFvehicles} Units
                  </span>
                </div>
              </div>

              <FormProvider {...methods}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-8">
                  {/* Verification Protocol Switch */}
                  <Controller
                    name="isAdminApproved"
                    control={control}
                    render={({ field }) => (
                      <div
                        className={`group relative flex items-center justify-between p-6 rounded-[24px] border-2 transition-all duration-300 ${
                          field.value
                            ? "bg-emerald-50/30 dark:bg-emerald-900/10 border-emerald-500/20 shadow-lg shadow-emerald-500/5"
                            : "bg-gray-50 dark:bg-gray-900/20 border-gray-100 dark:border-gray-800"
                        }`}>
                        <div className="space-y-1">
                          <p
                            className={`text-sm font-black uppercase italic tracking-tight transition-colors ${field.value ? "text-emerald-600" : "text-gray-500"}`}>
                            {field.value
                              ? "Deployment Approved"
                              : "Pending Verification"}
                          </p>
                          <p className="text-[10px] font-bold text-gray-400 uppercase">
                            {field.value
                              ? "Access granted to fleet portal"
                              : "Restricted system access"}
                          </p>
                        </div>

                        {/* 🏎️ High-Performance Switch UI */}
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={field.value}
                            onChange={(e) => field.onChange(e.target.checked)}
                          />
                          <div className="w-14 h-8 bg-gray-200 dark:bg-gray-800 rounded-full peer peer-checked:bg-emerald-600 transition-all duration-300 after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:after:translate-x-6 peer-checked:after:rotate-12 shadow-inner"></div>
                        </label>
                      </div>
                    )}
                  />

                  {/* Warning Info */}
                  <div className="flex gap-3 p-4 bg-orange-500/5 border border-orange-500/10 rounded-2xl">
                    <AlertCircle
                      size={18}
                      className="text-orange-500 shrink-0"
                    />
                    <p className="text-[10px] font-bold text-orange-600/80 uppercase italic leading-relaxed tracking-tight">
                      Confirming this status will send a system notification to
                      the operative. Use with caution during high-traffic
                      intervals.
                    </p>
                  </div>

                  {/* Action Button */}
                  <Button
                    type="submit"
                    disabled={updateUserPending}
                    className={`w-full h-16 font-black uppercase italic tracking-widest rounded-2xl shadow-xl transition-all active:scale-95 ${
                      methods.watch("isAdminApproved")
                        ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20"
                        : "bg-gray-900 dark:bg-white dark:text-gray-900 text-white"
                    }`}>
                    {updateUserPending
                      ? "Synchronizing..."
                      : "Apply Status Calibration"}
                  </Button>
                </form>
              </FormProvider>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default EditUserModal;
