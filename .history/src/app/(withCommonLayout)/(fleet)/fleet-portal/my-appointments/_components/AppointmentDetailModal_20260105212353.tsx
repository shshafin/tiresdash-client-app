"use client";

import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Tabs, Tab } from "@heroui/tabs";
import { Divider } from "@heroui/divider";
import {
  Car,
  Wrench,
  Calendar,
  MapPin,
  FileText,
  Download,
  Hash,
} from "lucide-react";
import StatusBadge from "./StatusBadge";

interface Props {
  isOpen: boolean;
  onOpenChange: () => void;
  appointment: any;
}

const AppointmentDetailModal = ({
  isOpen,
  onOpenChange,
  appointment,
}: Props) => {
  if (!appointment) return null;

  // 🛠️ Backend Base URL (তোর .env ফাইল অনুযায়ী 'http://localhost:5000' হবে)
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="3xl"
      scrollBehavior="inside"
      className="rounded-[40px] border border-gray-100 dark:border-gray-800">
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 p-8">
              <div className="flex justify-between items-center w-full pr-6">
                <div>
                  <h2 className="text-2xl font-black uppercase italic tracking-tighter">
                    Manifest <span className="text-rose-600">Details</span>
                  </h2>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                    Booking ID: #{appointment._id.toUpperCase()}
                  </p>
                </div>
                <StatusBadge status={appointment.status} />
              </div>
            </ModalHeader>

            <ModalBody className="px-8 pb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                  <div className="p-2 bg-white dark:bg-[#0f1115] rounded-xl text-rose-600 shadow-sm">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      Schedule
                    </p>
                    <p className="text-xs font-bold uppercase">
                      {appointment.date} @ {appointment.time}
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                  <div className="p-2 bg-white dark:bg-[#0f1115] rounded-xl text-rose-600 shadow-sm">
                    <MapPin size={18} />
                  </div>
                  <div className="truncate">
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      Service Location
                    </p>
                    <p className="text-xs font-bold uppercase truncate">
                      {appointment.address}
                    </p>
                  </div>
                </div>
              </div>

              <Tabs
                aria-label="Appointment Tabs"
                variant="underlined"
                color="danger"
                classNames={{
                  tabList:
                    "gap-6 w-full relative rounded-none p-0 border-b border-divider",
                  cursor: "w-full bg-rose-600",
                  tab: "max-w-fit px-0 h-12",
                  tabContent:
                    "group-data-[selected=true]:text-rose-600 font-black uppercase italic text-xs tracking-widest",
                }}>
                <Tab
                  key="vehicles"
                  title={`Fleet Units (${appointment.vehicles?.length})`}>
                  <div className="space-y-3 mt-4">
                    {appointment.vehicles?.map((vehicle: any) => (
                      <div
                        key={vehicle._id}
                        className="flex items-center justify-between p-4 bg-white dark:bg-[#0f1115] rounded-2xl border border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                          <Car
                            className="text-gray-400"
                            size={20}
                          />
                          <div>
                            <p className="text-xs font-black uppercase italic">
                              {vehicle.year} {vehicle.make} {vehicle.model}
                            </p>
                            <div className="flex gap-3 mt-1">
                              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                <Hash size={8} /> {vehicle.licensePlate}
                              </span>
                              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">
                                VIN: {vehicle.vin?.slice(-8)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Tab>

                <Tab
                  key="services"
                  title="Services Required">
                  <div className="space-y-3 mt-4">
                    {appointment.services?.map((service: any) => (
                      <div
                        key={service._id}
                        className="flex items-center justify-between p-4 bg-white dark:bg-[#0f1115] rounded-2xl border border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                          <Wrench
                            className="text-rose-600"
                            size={18}
                          />
                          <p className="text-xs font-black uppercase italic">
                            {service.serviceName}
                          </p>
                        </div>
                        <p className="text-xs font-bold text-rose-600">
                          ${service.servicePrice}
                        </p>
                      </div>
                    ))}
                    <Divider className="my-4" />
                    <div className="p-4 bg-rose-600/5 rounded-2xl border border-rose-600/10">
                      <p className="text-[9px] font-black text-rose-600 uppercase tracking-widest mb-1">
                        Fleet PO Number
                      </p>
                      <p className="text-sm font-black uppercase italic">
                        {appointment.poNumber || "N/A"}
                      </p>
                    </div>
                  </div>
                </Tab>

                {/* 📎 Attachments Tab - ✅ URL FIXED HERE */}
                <Tab
                  key="files"
                  title={`Attachments (${appointment.files?.length || 0})`}>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {appointment.files?.map((file: string, index: number) => {
                      // 🛠️ এখানে চেক করছি যদি ফাইল অলরেডি ফুল ইউআরএল না হয়, তবে বেজ ইউআরএল যোগ করছি
                      const fileUrl = file.startsWith("http")
                        ? file
                        : `${baseUrl}${file}`;

                      return (
                        <a
                          key={index}
                          href={fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-black/20 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-rose-600 transition-colors group">
                          <div className="flex items-center gap-3">
                            <FileText
                              size={16}
                              className="text-gray-400 group-hover:text-rose-600"
                            />
                            <span className="text-[10px] font-bold uppercase italic truncate w-32">
                              Document_{index + 1}
                            </span>
                          </div>
                          <Download
                            size={14}
                            className="text-gray-400"
                          />
                        </a>
                      );
                    })}
                    {(!appointment.files || appointment.files.length === 0) && (
                      <p className="col-span-2 text-center py-10 text-xs font-bold text-gray-400 uppercase italic">
                        No files attached to this manifest.
                      </p>
                    )}
                  </div>
                </Tab>
              </Tabs>

              {appointment.notes && (
                <div className="mt-8 p-6 bg-gray-50 dark:bg-black/20 rounded-[32px] border border-gray-100 dark:border-gray-800">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">
                    Technician Notes / Instructions
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 italic font-medium leading-relaxed">
                    "{appointment.notes}"
                  </p>
                </div>
              )}
            </ModalBody>

            <ModalFooter className="px-8 pb-8 pt-0">
              <Button
                variant="flat"
                onPress={onClose}
                className="font-black uppercase italic text-xs rounded-2xl px-8">
                Close
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default AppointmentDetailModal;
