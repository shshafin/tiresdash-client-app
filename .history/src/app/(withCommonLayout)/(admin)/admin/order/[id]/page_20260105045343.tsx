"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetSingleOrder } from "@/src/hooks/order.hook";
import { Button } from "@heroui/button";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Divider } from "@heroui/divider";
import { Spinner } from "@heroui/spinner";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  ArrowLeft,
  Package,
  CreditCard,
  Truck,
  Mail,
  Phone,
  Copy,
  Download,
  ShieldCheck,
  Wrench,
  PlusCircle,
  MapPin,
  Calendar,
  Hash,
  Receipt,
  CheckCircle2,
  Clock,
  AlertCircle,
  User,
} from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { useMemo } from "react";

const SingleOrderPage = () => {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  const { data: orderData, isLoading, isError } = useGetSingleOrder(orderId);
  const order: any = orderData?.data;

  const copyToClipboard = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.success("ID copied to clipboard!");
  };

  const statusConfig: any = {
    pending: {
      color: "warning",
      label: "Awaiting Action",
      bg: "bg-orange-500/10",
      text: "text-orange-600",
    },
    processing: {
      color: "primary",
      label: "In Production",
      bg: "bg-blue-500/10",
      text: "text-blue-600",
    },
    shipped: {
      color: "secondary",
      label: "In Transit",
      bg: "bg-purple-500/10",
      text: "text-purple-600",
    },
    delivered: {
      color: "success",
      label: "Mission Success",
      bg: "bg-emerald-500/10",
      text: "text-emerald-600",
    },
    cancelled: {
      color: "danger",
      label: "Terminated",
      bg: "bg-rose-500/10",
      text: "text-rose-600",
    },
  };

  // ✅ Fixed PDF Export Logic
  const handleExportPDF = () => {
    if (!order) return;
    const doc = new jsPDF();

    // Header
    doc.setFillColor(31, 41, 55); // Dark Slate
    doc.rect(0, 0, 210, 40, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text("TIRESDASH LOGISTICS", 20, 25);

    doc.setFontSize(9);
    doc.text(`ORDER MANIFEST: #${order._id.toUpperCase()}`, 140, 25);

    // Customer Info
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("BILLING & DEPLOYMENT:", 20, 55);
    doc.setFont("helvetica", "normal");
    doc.text(`${order.user.firstName} ${order.user.lastName}`, 20, 62);
    doc.text(order.user.email, 20, 68);
    doc.text(order.shippingAddress.street, 120, 62);
    doc.text(
      `${order.shippingAddress.city}, ${order.shippingAddress.state}`,
      120,
      68
    );

    // Table
    const tableRows = order.items.map((item: any) => [
      item.name,
      item.quantity,
      `$${item.price.toFixed(2)}`,
      `$${(item.price * item.quantity).toFixed(2)}`,
    ]);

    autoTable(doc, {
      startY: 80,
      head: [["Product Description", "Qty", "Unit Price", "Total"]],
      body: tableRows,
      theme: "grid",
      headStyles: { fillColor: [31, 41, 55] },
    });

    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.setFont("helvetica", "bold");
    doc.text(`GRAND TOTAL: $${order.totalPrice.toFixed(2)}`, 140, finalY);

    doc.save(`Invoice_${order._id.slice(-6)}.pdf`);
    toast.success("Invoice generated successfully");
  };

  if (isLoading)
    return (
      <div className="h-screen flex items-center justify-center">
        <Spinner
          size="lg"
          color="danger"
        />
      </div>
    );
  if (isError || !order)
    return <div className="p-10 text-center">Order record void.</div>;

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-[#0a0c10] text-gray-900 dark:text-slate-200 p-4 md:p-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* 🏁 Adaptive Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-gray-200 dark:border-slate-800 pb-8">
          <div className="flex items-center gap-5">
            <Button
              isIconOnly
              variant="flat"
              onPress={() => router.back()}
              className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl h-14 w-14">
              <ArrowLeft size={24} />
            </Button>
            <div>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none mb-2">
                Order <span className="text-rose-600">Manifest</span>
              </h1>
              <div className="flex items-center gap-2 font-mono text-xs text-gray-500">
                <Hash size={12} />
                <span>{order._id.toUpperCase()}</span>
                <Copy
                  size={12}
                  className="cursor-pointer"
                  onClick={() => copyToClipboard(order._id)}
                />
              </div>
            </div>
          </div>
          <Button
            onPress={handleExportPDF}
            className="bg-rose-600 text-white font-black uppercase italic rounded-2xl h-14 px-8 shadow-lg shadow-rose-600/20"
            startContent={<Download size={20} />}>
            Export Invoice
          </Button>
        </div>

        {/* ⚡ Status Calibration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatusBox
            title="Current Status"
            value={order.status}
            config={statusConfig[order.status.toLowerCase()]}
            icon={<Clock size={20} />}
          />
          <StatusBox
            title="Payment"
            value={order.payment?.paymentStatus || "PENDING"}
            config={
              order.payment?.paymentStatus === "completed"
                ? statusConfig.delivered
                : statusConfig.pending
            }
            icon={<CreditCard size={20} />}
          />
          <StatusBox
            title="Deployment"
            value={new Date(order.createdAt).toLocaleDateString()}
            sub={new Date(order.createdAt).toLocaleTimeString()}
            icon={<Calendar size={20} />}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* 📦 Payload (Items) */}
          <div className="xl:col-span-8 space-y-6">
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[32px] overflow-hidden shadow-sm">
              <CardHeader className="bg-gray-50 dark:bg-slate-900/50 p-6 border-b border-gray-100 dark:border-slate-800">
                <h2 className="text-sm font-black uppercase italic flex items-center gap-2">
                  <Package
                    size={16}
                    className="text-rose-600"
                  />{" "}
                  Cargo Breakdown
                </h2>
              </CardHeader>
              <CardBody className="p-0">
                {order.items.map((item: any, idx: number) => (
                  <div
                    key={idx}
                    className="p-6 md:p-8 border-b border-gray-50 dark:border-slate-800 last:border-0 flex flex-col md:flex-row gap-6">
                    <div className="relative w-24 h-24 rounded-2xl bg-gray-100 dark:bg-slate-800 p-2 shrink-0">
                      <Image
                        src={`${process.env.NEXT_PUBLIC_BASE_URL}${item.thumbnail}`}
                        alt="tire"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h3 className="font-black uppercase italic text-gray-800 dark:text-white leading-tight">
                          {item.name}
                        </h3>
                        <p className="font-black text-rose-600 italic text-xl">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">
                        Quantity: {item.quantity} Unit(s)
                      </p>

                      {/* Services breakdown */}
                      <div className="mt-4 flex flex-wrap gap-3">
                        {item.installationFee > 0 && (
                          <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-lg text-[10px] font-bold border border-emerald-100 dark:border-emerald-500/20 flex items-center gap-1">
                            <Wrench size={10} /> Pro Installation ($
                            {item.installationFee})
                          </div>
                        )}
                        {item.addonServices?.map((a: any, i: number) => (
                          <div
                            key={i}
                            className="px-3 py-1 bg-blue-50 dark:bg-blue-500/10 text-blue-600 rounded-lg text-[10px] font-bold border border-blue-100 dark:border-blue-500/20">
                            + {a.name} (${a.price})
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardBody>
            </Card>

            {/* Address Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ContactCard
                title="Personnel"
                name={`${order.user.firstName} ${order.user.lastName}`}
                email={order.user.email}
                phone={order.user.phone}
              />
              <AddressCard
                title="Deployment Address"
                address={order.shippingAddress}
              />
            </div>
          </div>

          {/* 💰 Financials (Right) */}
          <div className="xl:col-span-4 space-y-6">
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[32px] p-8 shadow-lg sticky top-8">
              <h3 className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-8 border-b pb-4">
                Financial Blueprint
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between text-sm font-bold text-gray-500 italic">
                  <span>Subtotal</span>
                  <span>${order.totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-emerald-600 italic">
                  <span>Freight</span>
                  <span>FREE</span>
                </div>
                <Divider className="my-4 opacity-50" />
                <div className="space-y-1">
                  <p className="text-[10px] font-black uppercase text-gray-400 italic">
                    Grand Total
                  </p>
                  <p className="text-5xl font-black text-gray-900 dark:text-white italic tracking-tighter">
                    ${order.totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="mt-10 p-6 bg-gray-50 dark:bg-slate-900/50 rounded-[24px] border border-gray-100 dark:border-slate-800 flex items-center gap-4">
                <div className="p-3 bg-white dark:bg-slate-800 rounded-xl text-rose-500 shadow-sm">
                  <CreditCard size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase text-gray-400">
                    Via
                  </p>
                  <p className="text-sm font-black uppercase italic dark:text-white">
                    {order.payment.paymentMethod.replace("_", " ")}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

// ✅ Clean Adaptive Components
const StatusBox = ({ title, value, config, sub, icon }: any) => (
  <div className="bg-white dark:bg-[#0f1115] p-6 rounded-[28px] border border-gray-100 dark:border-slate-800 shadow-sm flex items-center justify-between group transition-all hover:border-rose-500/30">
    <div className="space-y-2">
      <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
        {title}
      </p>
      <div
        className={`px-4 py-1 rounded-xl text-xs font-black uppercase italic border ${config?.bg} ${config?.text} border-current/20 inline-block`}>
        {value}
      </div>
      {sub && (
        <p className="text-[10px] font-bold text-gray-400 uppercase">{sub}</p>
      )}
    </div>
    <div className="text-gray-200 dark:text-slate-800 group-hover:text-rose-500/20 transition-colors">
      {icon}
    </div>
  </div>
);

const ContactBox = ({ icon, label, value }: any) => (
  <div className="flex items-center gap-3">
    <div className="text-rose-500">{icon}</div>
    <div className="min-w-0">
      <p className="text-[9px] font-bold text-gray-400 uppercase">{label}</p>
      <p className="text-xs font-black truncate text-gray-700 dark:text-slate-300 italic">
        {value || "N/A"}
      </p>
    </div>
  </div>
);

const ContactCard = ({ title, name, email, phone }: any) => (
  <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[32px] p-6 shadow-sm">
    <h3 className="text-[10px] font-black uppercase text-rose-600 mb-6 flex items-center gap-2 italic">
      <User size={14} /> {title}
    </h3>
    <div className="flex items-center gap-4 mb-6">
      <div className="h-14 w-14 bg-rose-600 text-white rounded-2xl flex items-center justify-center font-black text-xl italic">
        {name[0]}
      </div>
      <p className="font-black uppercase italic text-gray-800 dark:text-white truncate">
        {name}
      </p>
    </div>
    <div className="space-y-3">
      <ContactBox
        icon={<Mail size={14} />}
        label="Comm Link"
        value={email}
      />
      <ContactBox
        icon={<Phone size={14} />}
        label="Signal"
        value={phone}
      />
    </div>
  </Card>
);

const AddressCard = ({ title, address }: any) => (
  <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[32px] p-6 shadow-sm">
    <h3 className="text-[10px] font-black uppercase text-rose-600 mb-6 flex items-center gap-2 italic">
      <Truck size={14} /> {title}
    </h3>
    <div className="space-y-2">
      <p className="text-sm font-black uppercase italic dark:text-white leading-tight">
        {address.street}
      </p>
      <p className="text-xs font-bold text-gray-500">
        {address.city}, {address.state} {address.postalCode}
      </p>
      <div className="pt-4 border-t dark:border-slate-800 flex items-center gap-2">
        <MapPin
          size={12}
          className="text-rose-500"
        />
        <span className="text-[10px] font-black uppercase italic text-gray-400">
          {address.country}
        </span>
      </div>
    </div>
  </Card>
);

export default SingleOrderPage;
