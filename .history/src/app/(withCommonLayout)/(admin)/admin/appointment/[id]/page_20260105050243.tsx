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
  DollarSign,
} from "lucide-react";
import { Spinner } from "@heroui/spinner";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Chip } from "@heroui/chip";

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

  const appointment = useMemo(() => appointmentData?.data, [appointmentData]);

  // ✅ Adaptive Status Configuration
  const statusConfig: any = {
    confirmed: {
      color: "success",
      label: "Mission Confirmed",
      variant: "flat",
    },
    pending: {
      color: "warning",
      label: "Awaiting Calibration",
      variant: "flat",
    },
    payment_pending: {
      color: "warning",
      label: "Funds Pending",
      variant: "dot",
    },
    completed: {
      color: "primary",
      label: "Objective Accomplished",
      variant: "flat",
    },
    cancelled: {
      color: "danger",
      label: "Mission Aborted",
      variant: "bordered",
    },
  };

  if (isLoading) return <LoadingState />;
  if (isError || !appointment) return <ErrorState onRetry={() => refetch()} />;

  const currentStatus =
    statusConfig[appointment.status?.toLowerCase()] || statusConfig.pending;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0c10] text-gray-900 dark:text-slate-200 transition-colors duration-300 pb-20">
      {/* 🏁 Adaptive Command Header */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-[#0a0c10]/80 backdrop-blur-2xl border-b border-gray-200 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Button
              isIconOnly
              variant="flat"
              onPress={() => router.back()}
              className="bg-gray-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
              <ArrowLeft size={22} />
            </Button>
            <div>
              <h1 className="text-xl md:text-2xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
                Appointment <span className="text-indigo-600">Manifest</span>
              </h1>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 hidden sm:block">
                ID: {appointment._id}
              </p>
            </div>
          </div>
          <Chip
            startContent={<Activity size={14} />}
            color={currentStatus.color}
            variant={currentStatus.variant}
            className="h-10 px-4 font-black uppercase italic tracking-widest">
            {currentStatus.label}
          </Chip>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 🛠️ Main Operational Logic (Left) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Schedule Blueprint */}
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-200 dark:border-slate-800 rounded-[32px] shadow-sm">
              <CardHeader className="p-8 pb-0">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-600/10 rounded-2xl text-indigo-600">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-black italic uppercase text-gray-800 dark:text-white">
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
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-200 dark:border-slate-800 rounded-[32px] shadow-sm">
              <CardHeader className="p-8 pb-0">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-600/10 rounded-2xl text-emerald-600">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-black italic uppercase text-gray-800 dark:text-white">
                    Service Parameters
                  </h2>
                </div>
              </CardHeader>
              <CardBody className="p-8 pt-6 space-y-4">
                {appointment.services?.length > 0 ? (
                  appointment.services.map((service: any) => (
                    <div
                      key={service._id}
                      className="flex items-center justify-between p-6 bg-gray-50 dark:bg-slate-900/50 rounded-3xl border border-gray-100 dark:border-slate-800 hover:border-indigo-500/30 transition-all group">
                      <div className="flex items-center gap-5">
                        <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl border border-gray-200 dark:border-slate-700 shadow-sm group-hover:scale-110 transition-transform">
                          <Settings className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <div>
                          <p className="font-black italic uppercase text-gray-700 dark:text-white tracking-tight">
                            {service?.serviceName}
                          </p>
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                            {service?.serviceTitle || "Standard Protocol"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right text-indigo-600 dark:text-indigo-400 font-black italic text-xl">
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
            {/* Financial Clearance Card */}
            <Card className="bg-indigo-600 dark:bg-indigo-600 rounded-[32px] p-8 text-white shadow-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform duration-1000">
                <DollarSign size={120} />
              </div>
              <div className="relative z-10">
                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-100 mb-6 flex items-center gap-2 italic">
                  <ShieldCheck size={14} /> Settlement Summary
                </p>
                <div className="space-y-3 mb-8">
                  <div className="flex justify-between items-center text-indigo-50 font-bold italic uppercase text-[10px]">
                    <span>Base Value</span>
                    <span>
                      ${(appointment.payment?.amount || 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-indigo-50 font-bold italic uppercase text-[10px]">
                    <span>Tax & Duty</span>
                    <span>$0.00</span>
                  </div>
                </div>
                <Divider className="bg-white/20 my-6" />
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[9px] font-black uppercase text-indigo-100 tracking-widest opacity-80">
                      Total Valuation
                    </p>
                    <p className="text-4xl font-black italic tracking-tighter">
                      ${(appointment.payment?.amount || 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black uppercase text-indigo-100 tracking-widest opacity-80">
                      Method
                    </p>
                    <p className="text-sm font-black italic uppercase">
                      {appointment.payment?.paymentMethod || "CASH"}
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Operative / Customer Detail */}
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-200 dark:border-slate-800 rounded-[32px] p-8 shadow-sm relative overflow-hidden">
              <h3 className="text-[10px] font-black uppercase italic text-gray-400 mb-8 flex items-center gap-3 tracking-widest">
                <UserCheck
                  size={16}
                  className="text-indigo-600"
                />{" "}
                Personnel Profile
              </h3>
              <div className="flex items-center gap-5 mb-8">
                <div className="h-16 w-16 bg-gray-100 dark:bg-slate-800 rounded-[22px] flex items-center justify-center text-indigo-600 border border-gray-200 dark:border-slate-700 font-black text-2xl italic shadow-inner">
                  {appointment.user?.firstName?.[0]}
                </div>
                <div>
                  <p className="text-lg font-black italic uppercase text-gray-800 dark:text-white leading-tight">
                    {appointment.user?.firstName} {appointment.user?.lastName}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1 text-[9px] font-bold text-emerald-600 uppercase border border-emerald-200 dark:border-emerald-500/20 px-2 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/5">
                    <CheckCircle2 size={10} /> Verified Operative
                  </div>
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

            <div className="p-6 bg-blue-50 dark:bg-indigo-500/5 rounded-[28px] border border-blue-100 dark:border-indigo-500/10 flex gap-4">
              <Info
                className="text-blue-600 dark:text-indigo-400 shrink-0 mt-1"
                size={18}
              />
              <p className="text-[10px] font-bold text-gray-500 dark:text-slate-400 uppercase leading-relaxed italic">
                Deployment manifest synchronized. Verify operative credentials
                and timing before proceeding with service execution.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 🧱 Internal Adaptive Helper Components
const InfoBox = ({ label, value, icon }: any) => (
  <div className="p-6 bg-gray-50 dark:bg-slate-900/50 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-inner group transition-all hover:border-indigo-500/20">
    <div className="flex items-center gap-2 text-gray-400 dark:text-indigo-400 mb-3 opacity-80 group-hover:opacity-100">
      {icon}
      <p className="text-[9px] font-black uppercase tracking-[0.2em]">
        {label}
      </p>
    </div>
    <p className="text-xl font-black italic uppercase text-gray-700 dark:text-slate-100 tracking-tight">
      {value || "UNDEFINED"}
    </p>
  </div>
);

const ContactItem = ({ icon, value, label }: any) => (
  <div className="flex items-center gap-4 group">
    <div className="p-2.5 bg-gray-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800 text-gray-400 dark:text-slate-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors shadow-sm">
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-[8px] font-black text-gray-400 dark:text-slate-600 uppercase tracking-widest">
        {label}
      </p>
      <p className="text-xs font-bold text-gray-700 dark:text-slate-300 truncate italic">
        {value || "NO SIGNAL"}
      </p>
    </div>
  </div>
);

const LoadingState = () => (
  <div className="min-h-screen bg-gray-50 dark:bg-[#0a0c10] flex flex-col items-center justify-center space-y-6">
    <Spinner
      size="lg"
      color="danger"
    />
    <p className="text-sm font-black italic uppercase text-rose-600 animate-pulse tracking-[0.3em]">
      Accessing Manifest...
    </p>
  </div>
);

const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <div className="min-h-screen bg-white dark:bg-[#0a0c10] flex items-center justify-center p-8 text-center">
    <div className="max-w-md space-y-8 bg-gray-50 dark:bg-[#0f1115] p-12 rounded-[40px] border border-gray-200 dark:border-slate-800 shadow-xl">
      <AlertCircle
        size={80}
        className="text-rose-600 mx-auto"
      />
      <h2 className="text-3xl font-black italic uppercase text-gray-800 dark:text-white tracking-tighter">
        Sync Failed
      </h2>
      <p className="text-gray-500 dark:text-slate-500 font-medium italic leading-relaxed">
        The requested mission manifest could not be retrieved from the central
        nexus.
      </p>
      <Button
        onPress={onRetry}
        className="bg-rose-600 text-white font-black uppercase italic tracking-widest px-10 h-14 rounded-2xl shadow-xl shadow-rose-600/20">
        Recalibrate
      </Button>
    </div>
  </div>
);

const EmptyServices = () => (
  <div className="p-12 text-center bg-gray-50 dark:bg-slate-900/30 rounded-3xl border border-dashed border-gray-200 dark:border-slate-800">
    <Settings
      size={40}
      className="mx-auto text-gray-300 dark:text-slate-700 mb-4 animate-spin-slow"
    />
    <p className="text-sm font-bold text-gray-400 dark:text-slate-500 uppercase tracking-widest italic">
      No service parameters defined.
    </p>
  </div>
);

export default SingleAppointmentPage;
