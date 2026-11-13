"use client";

import { useGetSingleAppointment } from "@/src/hooks/appointment.hook";
import { useParams, useRouter } from "next/navigation";
import React, { useMemo } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Mail,
  Phone,
  MapPin,
  Wrench,
  CheckCircle2,
  AlertCircle,
  Settings,
  ShieldCheck,
  Zap,
  CreditCard,
  Hash,
  Activity,
  UserCheck,
  Info,
} from "lucide-react";
import { Spinner } from "@heroui/spinner";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Chip } from "@heroui/chip";
import clsx from "clsx";

const SingleAppointmentPage = () => {
  const params = useParams();
  const router = useRouter();
  const appointmentId = params.id as string;

  const {
    data: appointmentData,
    isLoading,
    isError,
    refetch,
  } = useGetSingleAppointment(appointmentId);

  // 🚀 Performance Optimization: Data computation memoization
  const appointment = useMemo(() => appointmentData?.data, [appointmentData]);

  const statusConfig: any = {
    confirmed: {
      color: "success",
      label: "Mission Confirmed",
      bg: "bg-emerald-500/10",
      text: "text-emerald-500",
    },
    pending: {
      color: "warning",
      label: "Awaiting Calibration",
      bg: "bg-amber-500/10",
      text: "text-amber-500",
    },
    payment_pending: {
      color: "warning",
      label: "Funds Pending",
      bg: "bg-orange-500/10",
      text: "text-orange-500",
    },
    completed: {
      color: "primary",
      label: "Objective Accomplished",
      bg: "bg-blue-500/10",
      text: "text-blue-500",
    },
    cancelled: {
      color: "danger",
      label: "Mission Aborted",
      bg: "bg-rose-500/10",
      text: "text-rose-500",
    },
  };

  if (isLoading) return <LoadingState />;
  if (isError || !appointment) return <ErrorState onRetry={() => refetch()} />;

  const currentStatus =
    statusConfig[appointment.status?.toLowerCase()] || statusConfig.pending;

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-200 transition-all duration-500 pb-20">
      {/* 🏁 Command Header */}
      <div className="sticky top-0 z-50 bg-[#0a0c10]/80 backdrop-blur-2xl border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button
              isIconOnly
              variant="flat"
              onPress={() => router.back()}
              className="bg-slate-900 border border-slate-800 rounded-2xl hover:bg-indigo-600 transition-all">
              <ArrowLeft size={22} />
            </Button>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black italic uppercase tracking-tighter text-white">
                Appointment <span className="text-indigo-500">Manifest</span>
              </h1>
              <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                <Hash size={10} /> {appointment._id}
              </div>
            </div>
          </div>
          <Chip
            startContent={<Activity size={14} />}
            className={clsx(
              "h-10 px-4 font-black uppercase italic tracking-widest border-none",
              currentStatus.bg,
              currentStatus.text
            )}>
            {currentStatus.label}
          </Chip>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 🛠️ Main Operational Logic (Left) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Schedule Blueprint */}
            <Card className="bg-[#0f1115] border border-slate-800 rounded-[40px] p-2 shadow-2xl overflow-hidden">
              <CardHeader className="p-8 pb-0">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-600/10 rounded-2xl text-indigo-500">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-black italic uppercase text-white">
                    Execution Timing
                  </h2>
                </div>
              </CardHeader>
              <CardBody className="p-8 pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <InfoBox
                  label="Target Date"
                  value={new Date(appointment.schedule?.date).toDateString()}
                  icon={<Calendar size={18} />}
                />
                <InfoBox
                  label="Time Slot"
                  value={appointment.schedule?.time}
                  icon={<Clock size={18} />}
                />
              </CardBody>
            </Card>

            {/* Service Deployment List */}
            <Card className="bg-[#0f1115] border border-slate-800 rounded-[40px] p-2 shadow-2xl">
              <CardHeader className="p-8 pb-0 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-600/10 rounded-2xl text-emerald-500">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-black italic uppercase text-white">
                    Service Parameters
                  </h2>
                </div>
                <Zap
                  size={24}
                  className="text-indigo-500 fill-indigo-500/20"
                />
              </CardHeader>
              <CardBody className="p-8 pt-6 space-y-4">
                {appointment.services?.length > 0 ? (
                  appointment.services.map((service: any) => (
                    <div
                      key={service._id}
                      className="flex items-center justify-between p-6 bg-slate-900/50 rounded-3xl border border-slate-800 hover:border-indigo-500/30 transition-all group">
                      <div className="flex items-center gap-5">
                        <div className="bg-slate-800 p-3 rounded-2xl border border-slate-700 group-hover:scale-110 transition-transform">
                          <Settings className="w-6 h-6 text-indigo-500" />
                        </div>
                        <div>
                          <p className="font-black italic uppercase text-white tracking-tight">
                            {service?.serviceName}
                          </p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                            {service?.serviceTitle || "Standard Protocol"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right text-indigo-500 font-black italic text-xl">
                        ${(service?.servicePrice || 0).toFixed(2)}
                      </div>
                    </div>
                  ))
                ) : (
                  <EmptyServices />
                )}
              </CardBody>
            </Card>
          </div>

          {/* 📊 Intelligence Panel (Right) */}
          <div className="lg:col-span-4 space-y-8">
            {/* Financial Clearance */}
            <Card className="bg-gradient-to-br from-indigo-600 to-purple-800 rounded-[40px] p-8 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform duration-1000">
                <CreditCard size={120} />
              </div>
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200 mb-6 flex items-center gap-2">
                  <ShieldCheck size={14} /> Settlement Summary
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-indigo-100/70 font-bold italic uppercase text-xs">
                    <span>Base Protocol</span>
                    <span>
                      ${(appointment.payment?.amount || 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-indigo-100/70 font-bold italic uppercase text-xs">
                    <span>Processing Fee</span>
                    <span>$0.00</span>
                  </div>
                </div>
                <Divider className="bg-white/10 my-6" />
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[9px] font-black uppercase text-indigo-200 tracking-widest">
                      Grand Total
                    </p>
                    <p className="text-4xl font-black italic tracking-tighter">
                      ${(appointment.payment?.amount || 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black uppercase text-indigo-200 tracking-widest">
                      Via
                    </p>
                    <p className="text-sm font-black italic uppercase">
                      {appointment.payment?.paymentMethod || "MANUAL"}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Operative Detail */}
            <Card className="bg-[#0f1115] border border-slate-800 rounded-[40px] p-8 shadow-xl overflow-hidden relative">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/5 blur-[60px]" />
              <h3 className="text-sm font-black uppercase italic text-slate-500 mb-8 flex items-center gap-3">
                <UserCheck
                  size={18}
                  className="text-indigo-500"
                />{" "}
                Operative Detail
              </h3>
              <div className="flex items-center gap-5 mb-8">
                <div className="h-16 w-16 bg-slate-800 rounded-[22px] flex items-center justify-center text-indigo-500 border border-slate-700 shadow-inner font-black text-2xl italic">
                  {appointment.user?.firstName?.[0]}
                </div>
                <div>
                  <p className="text-lg font-black italic uppercase text-white leading-tight">
                    {appointment.user?.firstName} {appointment.user?.lastName}
                  </p>
                  <Chip
                    size="sm"
                    variant="dot"
                    color="primary"
                    className="mt-2 text-[9px] uppercase tracking-tighter">
                    Verified Client
                  </Chip>
                </div>
              </div>
              <div className="space-y-4">
                <ContactItem
                  icon={<Mail size={14} />}
                  value={appointment.user?.email}
                  label="Comm Link"
                />
                <ContactItem
                  icon={<Phone size={14} />}
                  value={appointment.user?.phoneNumber}
                  label="Signal"
                />
              </div>
            </Card>

            {/* Final Engineers Note */}
            <div className="p-6 bg-indigo-500/5 rounded-[32px] border border-indigo-500/10 flex gap-4">
              <Info
                className="text-indigo-500 shrink-0 mt-1"
                size={18}
              />
              <p className="text-[10px] font-bold text-slate-400 uppercase leading-relaxed italic">
                Deployment manifest synchronized with local inventory. Ensure
                all service metrics are calibrated before objective execution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 🧱 Internal Helper Components (Modular & Fast)
const InfoBox = ({ label, value, icon }: any) => (
  <div className="p-6 bg-slate-900/50 rounded-3xl border border-slate-800 shadow-inner group transition-all hover:border-indigo-500/20">
    <div className="flex items-center gap-2 text-indigo-400 mb-3 opacity-60 group-hover:opacity-100 transition-opacity">
      {icon}
      <p className="text-[9px] font-black uppercase tracking-[0.2em]">
        {label}
      </p>
    </div>
    <p className="text-xl font-black italic uppercase text-slate-100 tracking-tight">
      {value || "NOT SPECIFIED"}
    </p>
  </div>
);

const ContactItem = ({ icon, value, label }: any) => (
  <div className="flex items-center gap-4 group">
    <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-slate-500 group-hover:text-indigo-500 transition-colors">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest">
        {label}
      </p>
      <p className="text-xs font-bold text-slate-300 truncate italic">
        {value || "NO DATA"}
      </p>
    </div>
  </div>
);

const LoadingState = () => (
  <div className="min-h-screen bg-[#0a0c10] flex flex-col items-center justify-center space-y-6">
    <Spinner
      size="lg"
      color="primary"
    />
    <p className="text-sm font-black italic uppercase text-indigo-500 animate-pulse tracking-[0.3em]">
      Accessing Mission Data...
    </p>
  </div>
);

const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center p-8 text-center">
    <div className="max-w-md space-y-8 bg-[#0f1115] p-12 rounded-[40px] border border-slate-800 shadow-2xl">
      <AlertCircle
        size={80}
        className="text-rose-600 mx-auto"
      />
      <h2 className="text-3xl font-black italic uppercase text-white tracking-tighter">
        Record Void
      </h2>
      <p className="text-slate-500 font-medium italic leading-relaxed">
        The requested deployment manifest could not be retrieved from the
        central database.
      </p>
      <Button
        onPress={onRetry}
        className="bg-rose-600 text-white font-black uppercase italic tracking-widest px-10 h-14 rounded-2xl shadow-xl shadow-rose-600/20">
        Try Recalibrate
      </Button>
    </div>
  </div>
);

const EmptyServices = () => (
  <div className="p-12 text-center bg-slate-900/30 rounded-3xl border border-dashed border-slate-800">
    <Settings
      size={40}
      className="mx-auto text-slate-700 mb-4 animate-spin-slow"
    />
    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest italic">
      No service parameters defined.
    </p>
  </div>
);

export default SingleAppointmentPage;
