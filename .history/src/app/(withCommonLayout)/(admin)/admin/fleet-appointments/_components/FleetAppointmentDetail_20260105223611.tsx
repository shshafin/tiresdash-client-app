"use client";

import React from "react";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import {
  Car,
  FileText,
  Download,
  MapPin,
  Wrench,
  Phone,
  User as UserIcon, // renamed correctly
} from "lucide-react";

export const DetailRow = ({ label, value, isItalic = false }: any) => (
  <div className="flex flex-col min-w-0">
    <span className="text-[8px] font-black text-default-300 uppercase tracking-widest leading-none mb-1">
      {label}
    </span>
    <span
      className={`text-[11px] font-bold uppercase truncate ${isItalic ? "italic text-default-500" : "text-default-700 dark:text-default-200"}`}>
      {value || "N/A"}
    </span>
  </div>
);

export default function FleetAppointmentDetail({
  isOpen,
  onClose,
  appointment,
}: any) {
  if (!appointment) return null;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const handleDownload = async (fileUrl: string) => {
    const fileName = fileUrl.split("/").pop() || "manifest_doc";
    const fullUrl = fileUrl.startsWith("http")
      ? fileUrl
      : `${baseUrl}${fileUrl}`;
    try {
      const res = await fetch(fullUrl);
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      window.open(fullUrl, "_blank");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      scrollBehavior="inside"
      backdrop="blur"
      placement="center"
      // 🚀 CSS Fixes for Navbar overlap and Responsiveness
      classNames={{
        wrapper: "z-[9999] pt-20 md:pt-0", // ন্যাভবারের নিচে পুশ করার জন্য pt-20 (মোবাইলে)
        backdrop: "z-[9998] bg-black/50 backdrop-blur-md", // ফুল ব্লার ইফেক্ট
        base: "max-h-[90vh] md:max-h-[85vh] m-4 md:m-0 rounded-[40px] border border-gray-100 dark:border-gray-800", // মোবাইলে হাইট কন্ট্রোল
      }}>
      <ModalContent>
        <ModalHeader className="p-6 md:p-8 pb-4 flex flex-col gap-2">
          <h2 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter">
            Manifest <span className="text-rose-600">Deep-Dive</span>
          </h2>
          <div className="flex gap-2">
            <Chip
              size="sm"
              variant="flat"
              color="danger"
              className="font-black italic text-[9px]">
              ID: {appointment?._id?.toUpperCase() || "LOADING..."}
            </Chip>
          </div>
        </ModalHeader>

        <ModalBody className="px-6 md:px-8 pt-0 space-y-6 overflow-x-hidden">
          {/* 👤 Contact Info Grid - মোবাইলে ১ কলাম, ডেক্সটপে ২ কলাম */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <Card
              shadow="none"
              className="bg-rose-50/50 dark:bg-rose-500/5 rounded-[32px] border border-rose-100 dark:border-rose-900/30">
              <CardBody className="p-5 md:p-6 space-y-4">
                <h4 className="font-black italic uppercase text-[10px] md:text-xs text-rose-600 flex items-center gap-2">
                  <UserIcon size={14} /> Fleet Account
                </h4>
                <div className="space-y-3">
                  <DetailRow
                    label="Client Name"
                    value={
                      appointment.fleetUser?.buisnessName ||
                      "Official Fleet User"
                    }
                  />
                  <DetailRow
                    label="Account Email"
                    value={appointment.fleetUser?.email}
                  />
                  <DetailRow
                    label="Primary Phone"
                    value={
                      appointment.fleetUser?.phoneNumber ||
                      appointment.fleetUser?.phone
                    }
                  />
                </div>
              </CardBody>
            </Card>

            <Card
              shadow="none"
              className="bg-blue-50/50 dark:bg-blue-500/5 rounded-[32px] border border-blue-100 dark:border-blue-900/30">
              <CardBody className="p-5 md:p-6 space-y-4">
                <h4 className="font-black italic uppercase text-[10px] md:text-xs text-blue-600 flex items-center gap-2">
                  <Phone size={14} /> Manifest Reference
                </h4>
                <div className="space-y-3">
                  <DetailRow
                    label="Ref Email"
                    value={appointment.fleetRef?.email}
                  />
                  <DetailRow
                    label="Ref Phone"
                    value={appointment.fleetRef?.phone}
                  />
                  <DetailRow
                    label="Dispatcher Note"
                    value={appointment.fleetRef?.note}
                    isItalic
                  />
                </div>
              </CardBody>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {/* Vehicles */}
            <Card
              shadow="none"
              className="bg-gray-50 dark:bg-black/20 rounded-[32px] border border-divider">
              <CardBody className="p-5 md:p-6 space-y-4">
                <h4 className="font-black italic uppercase text-[10px] md:text-xs text-rose-600 flex items-center gap-2">
                  <Car size={14} /> Deployed Units (
                  {appointment.vehicles?.length})
                </h4>
                <div className="space-y-3 max-h-[150px] overflow-y-auto pr-2 custom-scrollbar">
                  {appointment.vehicles?.map((v: any, i: number) => (
                    <div
                      key={i}
                      className="pb-2 border-b border-divider/50 last:border-none">
                      <p className="text-[10px] font-black uppercase italic">
                        {v.year} {v.make} {v.model}
                      </p>
                      <p className="text-[9px] font-bold text-default-400">
                        PLATE: {v.licensePlate} | VIN: {v.vin?.slice(-8)}
                      </p>
                    </div>
                  ))}
                </div>
              </CardBody>
            </Card>

            {/* Logistics */}
            <Card
              shadow="none"
              className="bg-gray-50 dark:bg-black/20 rounded-[32px] border border-divider">
              <CardBody className="p-5 md:p-6 space-y-4">
                <h4 className="font-black italic uppercase text-[10px] md:text-xs text-rose-600 flex items-center gap-2">
                  <MapPin size={14} /> Deployment Details
                </h4>
                <DetailRow
                  label="Address"
                  value={appointment.address}
                />
                <DetailRow
                  label="PO Number"
                  value={appointment.poNumber}
                />
                <DetailRow
                  label="Schedule"
                  value={`${appointment.date} @ ${appointment.time}`}
                />
              </CardBody>
            </Card>
          </div>

          {/* Files */}
          {appointment.files?.length > 0 && (
            <div className="space-y-3 pb-4">
              <h4 className="font-black italic uppercase text-[10px] md:text-xs flex items-center gap-2 px-2">
                <FileText size={14} /> Manifest Attachments
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {appointment.files.map((file: string, i: number) => (
                  <div
                    key={i}
                    onClick={() => handleDownload(file)}
                    className="p-3 bg-white dark:bg-white/5 rounded-2xl border border-divider flex items-center justify-between group cursor-pointer hover:border-rose-600 transition-all">
                    <span className="text-[9px] font-black italic uppercase truncate">
                      Manifest_Doc_{i + 1}
                    </span>
                    <Download
                      size={12}
                      className="text-default-300 group-hover:text-rose-600"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </ModalBody>

        <ModalFooter className="p-6 md:p-8 pt-0">
          <Button
            variant="flat"
            color="danger"
            onPress={onClose}
            fullWidth
            className="font-black uppercase italic text-xs rounded-2xl h-12">
            Close Manifest
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
