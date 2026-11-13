"use client";

import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/modal";
import { Button } from "@heroui/button";
import { Select, SelectItem } from "@heroui/select";
import { FormProvider } from "react-hook-form";
import FXInput from "@/src/components/form/FXInput";
import { UserPlus, MapPin, BadgeInfo, ShieldCheck } from "lucide-react";

const AddUserModal = ({
  isOpen,
  onOpenChange,
  methods,
  handleSubmit,
  onSubmit,
  createUserPending,
}: any) => {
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
      classNames={{
        base: "dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 rounded-[32px] p-2",
        header: "border-b border-gray-50 dark:border-gray-800/50",
      }}>
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/20 text-white">
                <UserPlus
                  size={22}
                  strokeWidth={2.5}
                />
              </div>
              <div className="flex flex-col">
                <h2 className="text-xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
                  Recruit <span className="text-blue-600">Personnel</span>
                </h2>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  System Access Provisioning
                </p>
              </div>
            </ModalHeader>

            <ModalBody className="py-8">
              <FormProvider {...methods}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-10">
                  {/* Section 1: Personal Profile */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 text-blue-600 border-b border-blue-600/10 pb-2">
                      <BadgeInfo size={16} />
                      <h3 className="text-xs font-black uppercase tracking-widest italic">
                        Personal Profile
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FXInput
                        label="First Name"
                        name="firstName"
                        required={true}
                        placeholder="e.g. John"
                      />
                      <FXInput
                        label="Last Name"
                        name="lastName"
                        required={true}
                        placeholder="e.g. Doe"
                      />
                      <FXInput
                        label="Email Address"
                        name="email"
                        type="email"
                        required={true}
                        placeholder="john@tiresdash.com"
                      />
                      <FXInput
                        label="Contact Number"
                        name="phone"
                        required={true}
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
                      <div className="space-y-1.5">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1 italic">
                          Access Level
                        </p>
                        <Select
                          variant="bordered"
                          placeholder="Select Role"
                          {...methods.register("role")}
                          defaultSelectedKeys={["user"]}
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
                      <FXInput
                        label="Security Password"
                        name="password"
                        type="text"
                        required={true}
                        placeholder="min 6 characters"
                      />
                    </div>
                  </div>

                  {/* Section 2: Deployment Address */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-2 text-orange-600 border-b border-orange-600/10 pb-2">
                      <MapPin size={16} />
                      <h3 className="text-xs font-black uppercase tracking-widest italic">
                        Deployment Address
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div className="md:col-span-2">
                        <FXInput
                          label="Address Line 1"
                          name="addressLine1"
                          required={true}
                          placeholder="Street address, P.O. box"
                        />
                      </div>
                      <FXInput
                        label="Apt/Suite"
                        name="addressLine2"
                        placeholder="Unit, Building"
                      />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                      <FXInput
                        label="City"
                        name="city"
                        required={true}
                      />
                      <FXInput
                        label="State/Prov"
                        name="state"
                        required={true}
                      />
                      <FXInput
                        label="Zip Code"
                        name="zipCode"
                        required={true}
                      />
                      <FXInput
                        label="Country"
                        name="country"
                        required={true}
                        defaultValue="USA"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4 flex flex-col gap-3">
                    <Button
                      type="submit"
                      disabled={createUserPending}
                      className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white font-black uppercase italic tracking-widest rounded-2xl shadow-xl shadow-blue-600/20 transition-all active:scale-95">
                      {createUserPending
                        ? "Transmitting Data..."
                        : "Finalize Recruitment"}
                    </Button>
                    <p className="text-[9px] text-center text-gray-400 uppercase font-bold tracking-tight italic">
                      Ensure all data is correct. System access will be granted
                      immediately upon confirmation.
                    </p>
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

export default AddUserModal;
