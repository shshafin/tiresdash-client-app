"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetSingleOrder } from "@/src/hooks/order.hook";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  ArrowLeft,
  Package,
  MapPin,
  CreditCard,
  Truck,
  Calendar,
  User as UserIcon,
  Mail,
  Phone,
  Copy,
  Download,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  RefreshCw,
  Wrench,
  PlusCircle,
  Hash,
  ShieldCheck,
  Receipt,
} from "lucide-react";
import Image from "next/image";
import { useRef, useMemo } from "react";
import { toast } from "sonner";
import clsx from "clsx";
import StatusBadge from "../_components/StatusBadge";

const SingleOrderPage = () => {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const {
    data: orderData,
    isLoading,
    isError,
    refetch,
  } = useGetSingleOrder(orderId);
  const order: any = orderData?.data;

  // 🚀 Performance: Calculated Price Stats (Memoized)
  const priceSummary = useMemo(() => {
    if (!order?.items) return { subtotal: 0, services: 0 };
    const subtotal = order.items.reduce(
      (acc: number, i: any) => acc + i.price * i.quantity,
      0
    );
    const services = order.totalPrice - subtotal;
    return { subtotal, services };
  }, [order]);

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.success("Manifest ID Copied");
  };

  // ✅ Your Premium Invoice Logic (Restored & Fixed)
  const handleExportPDF = async () => {
    try {
      toast("Forging your digital manifest...");
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.width;

      doc.setFillColor(15, 23, 42);
      doc.rect(0, 0, pageWidth, 55, "F");
      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(28);
      doc.text("TIRESDASH", 20, 30);
      doc.setFontSize(9);
      doc.text("PREMIUM AUTOMOTIVE SOLUTIONS", 20, 38);
      doc.text("INVOICE", pageWidth - 20, 35, { align: "right" });

      let y = 75;
      doc.setTextColor(100, 116, 139);
      doc.setFontSize(8);
      doc.text("BILL TO", 20, y);
      doc.text("INVOICE DETAILS", pageWidth - 80, y);

      doc.setTextColor(15, 23, 42);
      doc.setFontSize(11);
      doc.text(
        `${order.user.firstName} ${order.user.lastName}`.toUpperCase(),
        20,
        y + 7
      );
      doc.setFontSize(9);
      doc.text(order.user.email, 20, y + 13);
      doc.text(
        `NO: #${order._id.slice(-8).toUpperCase()}`,
        pageWidth - 80,
        y + 7
      );
      doc.text(
        `DATE: ${new Date(order.createdAt).toLocaleDateString()}`,
        pageWidth - 80,
        y + 12
      );

      const tableData = order.items.map((item: any) => [
        item.name.toUpperCase(),
        item.quantity.toString(),
        `$${item.price.toFixed(2)}`,
        `$${(item.price * item.quantity).toFixed(2)}`,
      ]);

      autoTable(doc, {
        startY: 110,
        head: [["Item Description", "Qty", "Price", "Total"]],
        body: tableData,
        theme: "striped",
        headStyles: { fillColor: [15, 23, 42] },
      });

      doc.save(`TiresDash_${order._id.slice(-6)}.pdf`);
      toast.success("Manifest downloaded!");
    } catch (error) {
      toast.error("Export failed.");
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError || !order) return <ErrorState onRetry={() => refetch()} />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0c10] text-gray-900 dark:text-slate-200 p-4 md:p-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* 🏁 Adaptive Command Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-gray-200 dark:border-slate-800 pb-8">
          <div className="flex items-center gap-5">
            <Button
              isIconOnly
              variant="flat"
              onPress={() => router.push("/profile/order")}
              className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl h-14 w-14 shadow-sm">
              <ArrowLeft size={24} />
            </Button>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <Receipt className="text-rose-600 w-5 h-5" />
                <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter leading-none">
                  Order <span className="text-rose-600">Manifest</span>
                </h1>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-gray-400">
                <Hash size={12} />
                <span>{order._id.toUpperCase()}</span>
                <Copy
                  size={12}
                  className="cursor-pointer hover:text-rose-500 transition-colors"
                  onClick={() => copyToClipboard(order._id)}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 w-full lg:w-auto">
            <StatusBadge
              status={order.status}
              type="order"
            />
            <Button
              onPress={handleExportPDF}
              className="bg-rose-600 text-white font-black uppercase italic rounded-2xl h-14 px-8 shadow-xl shadow-rose-600/20 grow lg:grow-0"
              startContent={<Download size={20} />}>
              Export Invoice
            </Button>
          </div>
        </div>

        {/* ⚡ Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <MetricBox
            label="Deployment Date"
            value={new Date(order.createdAt).toLocaleDateString()}
            icon={<Calendar />}
          />
          <MetricBox
            label="Unit Total"
            value={`${order.totalItems} Items`}
            icon={<Package />}
          />
          <MetricBox
            label="Settlement"
            value={`$${order.totalPrice.toFixed(2)}`}
            icon={<CreditCard />}
            highlight
          />
          <MetricBox
            label="Payment"
            value={order.payment.paymentStatus}
            icon={<ShieldCheck />}
            statusMode
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* 📦 Cargo Selection (Main Items) */}
          <div className="xl:col-span-8 space-y-6">
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[40px] overflow-hidden shadow-sm">
              <CardHeader className="p-8 border-b border-gray-50 dark:border-slate-800">
                <h2 className="text-lg font-black uppercase italic flex items-center gap-3">
                  <Package
                    className="text-rose-600"
                    size={20}
                  />{" "}
                  Order Payload
                </h2>
              </CardHeader>
              <CardBody className="p-0">
                {order.items.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-8 border-b border-gray-50 dark:border-slate-800 last:border-0 hover:bg-gray-50/50 dark:hover:bg-slate-900/30 transition-all">
                    <div className="flex flex-col md:flex-row gap-8">
                      <div className="relative w-full md:w-32 h-32 rounded-3xl bg-gray-100 dark:bg-slate-800 p-4 shrink-0 border border-gray-200 dark:border-slate-700">
                        <Image
                          src={`${process.env.NEXT_PUBLIC_BASE_URL}${item.thumbnail}`}
                          alt="tire"
                          fill
                          className="object-contain"
                        />
                      </div>
                      <div className="flex-1 space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="text-xl font-black italic uppercase text-gray-800 dark:text-white leading-tight">
                              {item.name}
                            </h3>
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                              {item.productType} • QTY: {item.quantity}
                            </p>
                          </div>
                          <p className="text-2xl font-black text-rose-600 italic tracking-tighter">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>

                        {/* Tech Service Breakdown */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {item.installationFee > 0 && (
                            <ServiceTag
                              icon={<Wrench />}
                              label="Pro Installation"
                              value={item.installationFee * item.quantity}
                              sub={item.installationService}
                            />
                          )}
                          {item.addonServices?.map((addon: any, ai: number) => (
                            <ServiceTag
                              key={ai}
                              icon={<PlusCircle />}
                              label={addon.name}
                              value={addon.price * item.quantity}
                              sub="Premium Addon"
                              color="blue"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardBody>
            </Card>

            {/* Address Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[40px] p-8 shadow-sm">
                <h3 className="text-sm font-black uppercase italic text-rose-600 mb-6 flex items-center gap-2">
                  <Truck size={16} /> Shipping Logistics
                </h3>
                <div className="space-y-2">
                  <p className="text-lg font-black uppercase italic dark:text-white">
                    {order.shippingAddress.street}
                  </p>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-tight">
                    {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                    {order.shippingAddress.postalCode}
                  </p>
                  <p className="pt-4 border-t dark:border-slate-800 mt-4 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">
                    {order.shippingAddress.country}
                  </p>
                </div>
              </Card>
              <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[40px] p-8 shadow-sm">
                <h3 className="text-sm font-black uppercase italic text-rose-600 mb-6 flex items-center gap-2">
                  <CreditCard size={16} /> Billing Reference
                </h3>
                <div className="space-y-2">
                  <p className="text-lg font-black uppercase italic dark:text-white">
                    {order.billingAddress.street}
                  </p>
                  <p className="text-sm font-bold text-gray-500 uppercase tracking-tight">
                    {order.billingAddress.city}, {order.billingAddress.state}{" "}
                    {order.billingAddress.postalCode}
                  </p>
                  <p className="pt-4 border-t dark:border-slate-800 mt-4 text-[10px] font-black text-gray-400 uppercase tracking-widest italic">
                    {order.billingAddress.country}
                  </p>
                </div>
              </Card>
            </div>
          </div>

          {/* 📊 Order Summary (Sticky Sidebar) */}
          <div className="xl:col-span-4 space-y-6">
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[40px] p-8 shadow-xl sticky top-8 transition-all hover:border-rose-500/20">
              <h3 className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-10 border-b pb-4">
                Financial Blueprint
              </h3>
              <div className="space-y-5">
                <div className="flex justify-between items-center text-sm font-bold text-gray-500 italic">
                  <span>Base Products</span>
                  <span>${priceSummary.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold text-blue-600 italic">
                  <span>Tech Services</span>
                  <span>+ ${priceSummary.services.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold text-emerald-600 italic">
                  <span>Shipping Freight</span>
                  <span className="uppercase">Free</span>
                </div>
                <Divider className="my-6 opacity-50" />
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-black uppercase text-gray-400 italic mb-1">
                      Final Valuation
                    </p>
                    <p className="text-5xl font-black italic text-gray-900 dark:text-white tracking-tighter leading-none">
                      ${order.totalPrice.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 p-6 bg-gray-50 dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800">
                <p className="text-[10px] font-black uppercase text-gray-400 mb-4 italic tracking-widest">
                  Authorized via
                </p>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white dark:bg-slate-800 rounded-2xl shadow-sm text-rose-600">
                    <CreditCard size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase italic dark:text-white">
                      {order.payment.paymentMethod.replace("_", " ")}
                    </p>
                    <p className="text-[9px] font-bold text-emerald-600 uppercase tracking-widest mt-0.5">
                      Secure Transaction
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tracking / Additional info if exists */}
            {order.trackingNumber && (
              <Card className="bg-gray-900 border border-slate-800 rounded-[32px] p-6 text-white shadow-2xl overflow-hidden relative group">
                <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-125 transition-transform duration-700">
                  <Truck size={100} />
                </div>
                <p className="text-[10px] font-black text-rose-500 uppercase italic mb-4">
                  Deployment Tracking
                </p>
                <p className="text-xl font-mono font-bold tracking-[0.2em] mb-2">
                  {order.trackingNumber}
                </p>
                <p className="text-[10px] text-gray-400 uppercase font-bold">
                  Logistics Hub: Verified
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// 🧱 Adaptive Sub-Components
const MetricBox = ({ label, value, icon, highlight, statusMode }: any) => (
  <div
    className={clsx(
      "p-6 rounded-[32px] border transition-all duration-300 shadow-sm",
      highlight
        ? "bg-rose-600 text-white border-rose-600"
        : "bg-white dark:bg-[#0f1115] border-gray-100 dark:border-slate-800 text-gray-900 dark:text-white"
    )}>
    <div
      className={clsx("mb-4", highlight ? "text-white/80" : "text-rose-500")}>
      {icon}
    </div>
    <p
      className={clsx(
        "text-[9px] font-black uppercase tracking-widest mb-1 italic",
        highlight ? "text-white/60" : "text-gray-400"
      )}>
      {label}
    </p>
    <p
      className={clsx(
        "text-lg font-black italic uppercase truncate",
        statusMode && "text-emerald-500"
      )}>
      {value}
    </p>
  </div>
);

const ServiceTag = ({ icon, label, value, sub, color = "rose" }: any) => {
  const isRose = color === "rose";
  return (
    <div
      className={clsx(
        "flex items-center justify-between p-4 rounded-2xl border transition-colors",
        isRose
          ? "bg-rose-50 dark:bg-rose-900/10 border-rose-100 dark:border-rose-900/20"
          : "bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/20"
      )}>
      <div className="flex items-center gap-3">
        <div className={isRose ? "text-rose-600" : "text-blue-600"}>{icon}</div>
        <div>
          <p
            className={clsx(
              "text-[10px] font-black uppercase italic tracking-tighter leading-none",
              isRose ? "text-rose-600" : "text-blue-600"
            )}>
            {label}
          </p>
          <p className="text-[9px] text-gray-500 font-bold uppercase mt-1">
            {sub}
          </p>
        </div>
      </div>
      <span
        className={clsx(
          "font-black italic text-xs whitespace-nowrap",
          isRose
            ? "text-rose-700 dark:text-rose-400"
            : "text-blue-700 dark:text-blue-400"
        )}>
        + ${value.toFixed(2)}
      </span>
    </div>
  );
};

const LoadingSpinner = () => (
  <div className="h-screen flex flex-col items-center justify-center bg-white dark:bg-[#0a0c10]">
    <RefreshCw
      className="animate-spin text-rose-600 mb-4"
      size={40}
    />
    <p className="text-xs font-black italic uppercase tracking-[0.3em] text-rose-600 animate-pulse">
      Initializing Manifest...
    </p>
  </div>
);

const ErrorState = ({ onRetry }: { onRetry: () => void }) => (
  <div className="h-screen flex flex-col items-center justify-center bg-white dark:bg-[#0a0c10] p-10 text-center">
    <AlertCircle
      size={80}
      className="text-rose-600 mb-6"
    />
    <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-2">
      Access Void
    </h2>
    <p className="text-gray-500 max-w-sm mb-8 font-medium italic">
      The requested order payload could not be synchronized with the fleet data.
    </p>
    <Button
      onPress={onRetry}
      className="bg-rose-600 text-white font-black uppercase italic rounded-2xl h-14 px-10 shadow-xl shadow-rose-600/20">
      Recalibrate Sync
    </Button>
  </div>
);

export default SingleOrderPage;
