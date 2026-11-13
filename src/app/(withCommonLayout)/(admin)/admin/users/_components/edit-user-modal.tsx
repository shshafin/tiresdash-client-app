"use client";

import { useEffect } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/modal";
import { Button } from "@heroui/button";
import { Select, SelectItem } from "@heroui/select";
import { FormProvider } from "react-hook-form";
import { UserCog, MapPin, BadgeInfo } from "lucide-react";
import FXInput from "@/src/components/form/FXInput";

const EditUserModal = ({
  isOpen,
  onOpenChange,
  methods,
  onSubmit,
  updateUserPending,
  selected, // renaming defaultValues to selected for clarity
}: any) => {
  const { handleSubmit, reset } = methods;

  // 🚀 UI FIX: Sync form with selected user when modal opens
  useEffect(() => {
    if (selected && isOpen) {
      reset({
        firstName: selected.firstName,
        lastName: selected.lastName,
        email: selected.email,
        phone: selected.phone,
        role: selected.role,
        addressLine1: selected.addressLine1,
        addressLine2: selected.addressLine2,
        city: selected.city,
        state: selected.state,
        zipCode: selected.zipCode,
        country: selected.country || "USA",
      });
    }
  }, [selected, isOpen, reset]);

  if (!selected) return null;

  const roleOptions = [
    { value: "user", label: "Standard User" },
    { value: "admin", label: "Administrator" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="3xl"
      backdrop="blur"
      scrollBehavior="inside"
      placement="top-center"
      classNames={{
        base: "dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 rounded-[32px] p-2 mt-20 md:mt-32",
        header: "border-b border-gray-50 dark:border-gray-800/50",
      }}>
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/20 text-white">
                <UserCog
                  size={22}
                  strokeWidth={2.5}
                />
              </div>
              <div className="flex flex-col">
                <h2 className="text-xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
                  Tune <span className="text-blue-600">Personnel</span>
                </h2>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  Update Security Clearance
                </p>
              </div>
            </ModalHeader>

            <ModalBody className="py-8">
              <FormProvider {...methods}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-10">
                  {/* Section 1: Personnel Identity */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 text-blue-600 border-b border-blue-600/10 pb-2">
                      <BadgeInfo size={16} />
                      <h3 className="text-xs font-black uppercase tracking-widest italic">
                        Identity Specs
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FXInput
                        label="First Name"
                        name="firstName"
                        required
                      />
                      <FXInput
                        label="Last Name"
                        name="lastName"
                        required
                      />
                      <FXInput
                        label="Email Address"
                        name="email"
                        type="email"
                        required
                      />
                      <FXInput
                        label="Contact Number"
                        name="phone"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
                      <div className="space-y-1.5">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                          Role Calibration
                        </p>
                        <Select
                          variant="bordered"
                          placeholder="Select Role"
                          {...methods.register("role")}
                          defaultSelectedKeys={[selected?.role || "user"]}
                          classNames={{
                            trigger:
                              "h-14 rounded-2xl border-gray-100 dark:border-gray-800 focus-within:!border-blue-500",
                          }}>
                          {roleOptions.map((role) => (
                            <SelectItem
                              key={role.value}
                              textValue={role.label}>
                              {role.label}
                            </SelectItem>
                          ))}
                        </Select>
                      </div>
                      <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200 dark:border-gray-800">
                        <p className="text-[9px] font-bold text-gray-400 uppercase italic leading-tight">
                          * Password remains unchanged unless modified via
                          security settings.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Deployment Logistics */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 text-orange-600 border-b border-orange-600/10 pb-2">
                      <MapPin size={16} />
                      <h3 className="text-xs font-black uppercase tracking-widest italic">
                        Deployment Logistics
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div className="md:col-span-2">
                        <FXInput
                          label="Address Line 1"
                          name="addressLine1"
                          required
                        />
                      </div>
                      <FXInput
                        label="Apt/Suite"
                        name="addressLine2"
                      />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                      <FXInput
                        label="City"
                        name="city"
                        required
                      />
                      <FXInput
                        label="State/Prov"
                        name="state"
                        required
                      />
                      <FXInput
                        label="Zip Code"
                        name="zipCode"
                        required
                      />
                      <FXInput
                        label="Country"
                        name="country"
                        required
                      />
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled={updateUserPending}
                      className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase italic tracking-widest rounded-2xl shadow-xl shadow-blue-600/20 transition-all active:scale-95">
                      {updateUserPending
                        ? "Calibrating Personnel..."
                        : "Apply Calibration"}
                    </Button>
                  </div>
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
