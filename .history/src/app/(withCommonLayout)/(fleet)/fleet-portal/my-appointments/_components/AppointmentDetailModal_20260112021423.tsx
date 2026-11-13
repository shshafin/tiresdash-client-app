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
import { Card, CardBody } from "@heroui/card";
import {
  Car,
  Wrench,
  Calendar,
  MapPin,
  FileText,
  Download,
  Hash,
  UserCheck,
  Mail,
  Phone,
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

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const handleDownload = async (fileUrl: string, originalName: string) => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", originalName);
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      window.open(fileUrl, "_blank");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="3xl"
      scrollBehavior="inside"
      placement="center"
      backdrop="blur"
      classNames={{
        // 🚀 ফিক্স: ন্যাভবারের নিচে চাপা পড়া রোধ করতে এবং মোবাইলে প্রপার ব্লার দিতে
        wrapper: "z-[9999] pt-20 md:pt-0",
        backdrop: "z-[9998] bg-black/50 backdrop-blur-md",
        base: "max-h-[90vh] md:max-h-[85vh] m-4 md:m-0 rounded-[40px] border border-gray-100 dark:border-gray-800",
      }}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 p-6 md:p-8 pb-4">
              <div className="flex justify-between items-start w-full">
                <div className="max-w-[70%]">
                  <h2 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter leading-none">
                    Manifest <span className="text-rose-600">Details</span>
                  </h2>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-2 truncate">
                    Booking ID: #{appointment._id.toUpperCase()}
                  </p>
                </div>
                <StatusBadge status={appointment.status} />
              </div>
            </ModalHeader>

            <ModalBody className="px-6 md:px-8 pb-6 overflow-x-hidden">
              {/* Quick Info Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-6">
                <div className="p-3 md:p-4 bg-gray-50 dark:bg-black/20 rounded-2xl md:rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                  <div className="p-2 bg-white dark:bg-[#0f1115] rounded-xl text-rose-600 shadow-sm flex-shrink-0">
                    <Calendar size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
                      Schedule
                    </p>
                    <p className="text-[10px] md:text-xs font-bold uppercase truncate">
                      {appointment.date} @ {appointment.time}
                    </p>
                  </div>
                </div>
                <div className="p-3 md:p-4 bg-gray-50 dark:bg-black/20 rounded-2xl md:rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-3">
                  <div className="p-2 bg-white dark:bg-[#0f1115] rounded-xl text-rose-600 shadow-sm flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
                      Service Site
                    </p>
                    <p className="text-[10px] md:text-xs font-bold uppercase truncate">
                      {appointment.address}
                    </p>
                  </div>
                </div>
              </div>

              <Tabs
                aria-label="Manifest Details"
                variant="underlined"
                color="danger"
                classNames={{
                  tabList:
                    "gap-4 md:gap-6 w-full relative rounded-none p-0 border-b border-divider",
                  cursor: "w-full bg-rose-600",
                  tab: "max-w-fit px-0 h-10 md:h-12",
                  tabContent:
                    "group-data-[selected=true]:text-rose-600 font-black uppercase italic text-[10px] md:text-xs tracking-widest",
                }}>
                {/* 🚗 Vehicles Tab */}
                <Tab
                  key="vehicles"
                  title={`Units (${appointment.vehicles?.length})`}>
                  <div className="space-y-3 mt-4">
                    {appointment.vehicles?.map((vehicle: any) => (
                      <div
                        key={vehicle._id}
                        className="flex items-center justify-between p-3 md:p-4 bg-white dark:bg-[#0f1115] rounded-xl md:rounded-2xl border border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-3 min-w-0">
                          <Car
                            className="text-gray-400 flex-shrink-0"
                            size={16}
                          />
                          <div className="truncate">
                            <p className="text-[10px] md:text-xs font-black uppercase italic truncate">
                              {vehicle.year} {vehicle.make} {vehicle.model}
                            </p>
                            <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest truncate mt-0.5 flex items-center gap-1">
                              <Hash size={8} /> {vehicle.licensePlate} | VIN:{" "}
                              {vehicle.vin?.slice(-8)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Tab>

                {/* 🛠️ Services Tab */}
                <Tab
                  key="services"
                  title="Services">
                  <div className="space-y-3 mt-4">
                    {appointment.services?.map((service: any) => (
                      <div
                        key={service._id}
                        className="flex items-center justify-between p-3 md:p-4 bg-white dark:bg-[#0f1115] rounded-xl md:rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                        <div className="flex items-center gap-3">
                          <Wrench
                            className="text-rose-600"
                            size={16}
                          />
                          <p className="text-[10px] md:text-xs font-black uppercase italic">
                            {service.serviceName}
                          </p>
                        </div>
                        <p className="text-[10px] md:text-xs font-bold text-rose-600">
                          ${service.servicePrice}
                        </p>
                      </div>
                    ))}
                    <Divider className="my-4" />
                    <div className="p-4 bg-rose-600/5 rounded-2xl border border-rose-600/10">
                      <p className="text-[9px] font-black text-rose-600 uppercase tracking-widest mb-1">
                        Fleet PO Number
                      </p>
                      <p className="text-sm font-black uppercase italic tracking-tighter">
                        {appointment.poNumber || "N/A"}
                      </p>
                    </div>
                  </div>
                </Tab>

                {/* 📞 Assigned Ref Tab (New) */}
                <Tab
                  key="contact"
                  title="Manifest Ref">
                  <div className="mt-4 space-y-4">
                    {appointment.fleetRef?.phone ||
                    appointment.fleetRef?.email ? (
                      <Card
                        shadow="none"
                        className="bg-blue-50/50 dark:bg-blue-500/5 rounded-[32px] border border-blue-100 dark:border-blue-900/30">
                        <CardBody className="p-6 space-y-4">
                          <h4 className="font-black italic uppercase text-xs text-blue-600 flex items-center gap-2">
                            <UserCheck size={16} /> Assigned Dispatcher
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="flex flex-col">
                              <span className="text-[8px] font-black text-default-300 uppercase tracking-widest mb-1">
                                Phone Number
                              </span>
                              <span className="text-[11px] font-bold uppercase text-blue-600">
                                {appointment.fleetRef.phone || "N/A"}
                              </span>
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[8px] font-black text-default-300 uppercase tracking-widest mb-1">
                                Work Email
                              </span>
                              <span className="text-[11px] font-bold uppercase text-default-700 dark:text-default-200 truncate">
                                {appointment.fleetRef.email || "N/A"}
                              </span>
                            </div>
                          </div>
                          {appointment.fleetRef.note && (
                            <div className="pt-2 border-t border-blue-100/50 dark:border-blue-900/20">
                              <span className="text-[8px] font-black text-default-300 uppercase tracking-widest mb-1 block">
                                Instructions
                              </span>
                              <p className="text-[11px] font-bold italic text-default-500">
                                "{appointment.fleetRef.note}"
                              </p>
                            </div>
                          )}
                        </CardBody>
                      </Card>
                    ) : (
                      <div className="p-10 text-center bg-gray-50 dark:bg-black/20 rounded-[32px] border border-dashed border-divider">
                        <UserCheck
                          size={32}
                          className="mx-auto text-gray-200 mb-2"
                        />
                        <p className="text-[10px] font-black uppercase italic text-gray-400">
                          Waiting for admin to assign a manifest contact.
                        </p>
                      </div>
                    )}
                  </div>
                </Tab>

                {/* 📎 Attachments Tab */}
                <Tab
                  key="files"
                  title={`Files (${appointment.files?.length || 0})`}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                    {appointment.files?.map((file: string, index: number) => {
                      const fileUrl = file.startsWith("http")
                        ? file
                        : `${baseUrl}${file}`;
                      const fileName =
                        file.split("/").pop() || `Attachment_${index + 1}`;
                      return (
                        <div
                          key={index}
                          onClick={() => handleDownload(fileUrl, fileName)}
                          className="flex items-center justify-between p-3 bg-white dark:bg-[#0f1115] rounded-xl border border-gray-100 dark:border-gray-800 hover:border-rose-600 transition-all cursor-pointer group">
                          <div className="flex items-center gap-2 truncate">
                            <FileText
                              size={16}
                              className="text-gray-400 group-hover:text-rose-600"
                            />
                            <span className="text-[9px] font-black uppercase italic truncate w-24 md:w-32">
                              {fileName}
                            </span>
                          </div>
                          <Download
                            size={14}
                            className="text-gray-400 group-hover:text-rose-600"
                          />
                        </div>
                      );
                    })}
                    {(!appointment.files || appointment.files.length === 0) && (
                      <p className="col-span-full text-center py-10 text-[10px] font-black text-gray-400 uppercase italic">
                        No files attached.
                      </p>
                    )}
                  </div>
                </Tab>
              </Tabs>

              {appointment.notes && (
                <div className="mt-6 p-4 bg-gray-50 dark:bg-black/20 rounded-2xl border border-gray-100 dark:border-gray-800">
                  <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">
                    Technician Notes
                  </p>
                  <p className="text-[11px] text-gray-600 dark:text-gray-400 italic font-medium leading-tight">
                    "{appointment.notes}"
                  </p>
                </div>
              )}
            </ModalBody>

            <ModalFooter className="px-6 md:px-8 pb-6 pt-0">
              <Button
                size="sm"
                variant="flat"
                onPress={onClose}
                fullWidth
                className="font-black uppercase italic text-xs rounded-xl h-11">
                Close Details
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default AppointmentDetailModal;
