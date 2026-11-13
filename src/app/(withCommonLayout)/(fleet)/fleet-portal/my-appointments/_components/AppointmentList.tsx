"use client";

import React, { useState } from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import {
  Calendar,
  MapPin,
  Car,
  Eye,
  ChevronRight,
  UserCheck,
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import AppointmentDetailModal from "./AppointmentDetailModal";

const AppointmentList = ({ appointments }: { appointments: any[] }) => {
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);

  if (appointments.length === 0) {
    return (
      <div className="text-center py-20 bg-white dark:bg-[#0f1115] rounded-[40px] border-2 border-dashed border-gray-100 dark:border-gray-800">
        <Calendar
          size={48}
          className="mx-auto text-gray-200 mb-4"
        />
        <h3 className="text-lg font-black uppercase italic tracking-tighter text-gray-400">
          No Manifests Found
        </h3>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appointments.map((apt) => (
          <Card
            key={apt._id}
            className="rounded-[32px] border border-gray-100 dark:border-gray-800 hover:shadow-2xl transition-all group overflow-hidden">
            <CardBody className="p-6">
              <div className="flex justify-between items-start mb-6">
                <StatusBadge status={apt.status} />
                <span className="text-[10px] font-bold text-gray-400 font-mono">
                  #{apt._id.slice(-6).toUpperCase()}
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-rose-600 rounded-xl text-white">
                    <Car size={18} />
                  </div>
                  <div>
                    <h4 className="font-black uppercase italic text-sm">
                      {apt.vehicles?.length}{" "}
                      {apt.vehicles?.length > 1 ? "Units" : "Unit"} Deployment
                    </h4>
                    <p className="text-[10px] text-rose-600 font-bold uppercase tracking-widest italic">
                      {apt.vehicles?.[0]?.year} {apt.vehicles?.[0]?.make}{" "}
                      {apt.vehicles?.[0]?.model}
                      {apt.vehicles?.length > 1 &&
                        ` +${apt.vehicles.length - 1} more`}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-b border-divider pb-4">
                  <div className="flex items-center gap-2 text-gray-500">
                    <Calendar
                      size={14}
                      className="text-rose-600"
                    />
                    <span className="text-[11px] font-bold uppercase italic">
                      {apt.date} • {apt.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500">
                    <MapPin
                      size={14}
                      className="text-rose-600"
                    />
                    <span className="text-[11px] font-bold uppercase italic truncate w-full">
                      {apt.address}
                    </span>
                  </div>
                </div>

                {/* 📞 Assigned Ref Preview on Card */}
                {apt.fleetRef?.phone && (
                  <div className="flex items-center justify-between bg-blue-50/50 dark:bg-blue-500/5 p-3 rounded-2xl border border-blue-100/50 dark:border-blue-900/20 mt-2">
                    <div className="flex items-center gap-2">
                      <UserCheck
                        size={14}
                        className="text-blue-600"
                      />
                      <span className="text-[9px] font-black uppercase italic text-blue-600">
                        Assigned Ref
                      </span>
                    </div>
                    <span className="text-[10px] font-bold text-default-600 italic">
                      {apt.fleetRef.phone}
                    </span>
                  </div>
                )}
              </div>

              <Button
                fullWidth
                variant="flat"
                className="mt-6 font-black uppercase italic text-[10px] rounded-xl h-11 group-hover:bg-rose-600 group-hover:text-white transition-all"
                onPress={() => setSelectedAppointment(apt)}
                endContent={<ChevronRight size={14} />}>
                Manifest Details
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>

      {selectedAppointment && (
        <AppointmentDetailModal
          isOpen={!!selectedAppointment}
          onOpenChange={() => setSelectedAppointment(null)}
          appointment={selectedAppointment}
        />
      )}
    </>
  );
};

export default AppointmentList;
