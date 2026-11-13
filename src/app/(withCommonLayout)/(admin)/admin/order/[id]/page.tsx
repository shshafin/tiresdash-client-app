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

  // ✅ RESTORED: Full Detailed Invoice Export
  const handleExportPDF = () => {
    if (!order) return;
    const doc = new jsPDF();

    // 🏎️ Premium Header with Company Branding
    doc.setFillColor(220, 38, 38); // Red
    doc.rect(0, 0, 210, 50, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.setFont("helvetica", "bold");
    doc.text("TIRES DASH", 20, 25);

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text("Professional Tire & Wheel Solutions", 20, 32);
    doc.text("Email: info@tiresdash.com | Phone: +1 (555) 123-4567", 20, 38);

    // Invoice Title
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("INVOICE", 170, 25);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(`#${order._id.slice(-8).toUpperCase()}`, 170, 32);
    doc.text(new Date(order.createdAt).toLocaleDateString(), 170, 38);

    // Customer & Shipping Info Section
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("BILL TO:", 20, 65);
    doc.setFont("helvetica", "normal");
    doc.text(`${order.user.firstName} ${order.user.lastName}`, 20, 72);
    doc.text(order.user.email, 20, 78);
    if (order.user.phone) doc.text(order.user.phone, 20, 84);

    doc.setFont("helvetica", "bold");
    doc.text("SHIP TO:", 110, 65);
    doc.setFont("helvetica", "normal");
    doc.text(order.shippingAddress.street, 110, 72);
    doc.text(
      `${order.shippingAddress.city}, ${order.shippingAddress.state}`,
      110,
      78
    );
    doc.text(
      `${order.shippingAddress.postalCode}, ${order.shippingAddress.country}`,
      110,
      84
    );

    // 📋 Detailed Items Table Breakdown
    const tableData: any[] = [];
    order.items.forEach((item: any) => {
      // 1. Main Product
      tableData.push([
        item.name,
        item.quantity.toString(),
        `$${item.price.toFixed(2)}`,
        `$${(item.price * item.quantity).toFixed(2)}`,
      ]);

      // 2. Installation (if exists)
      if (item.installationFee > 0) {
        tableData.push([
          `   └─ ${item.installationService || "Installation Service"}`,
          item.quantity.toString(),
          `$${item.installationFee.toFixed(2)}`,
          `$${(item.installationFee * item.quantity).toFixed(2)}`,
        ]);
      }

      // 3. Addon Services (if exists)
      if (item.addonServices && item.addonServices.length > 0) {
        item.addonServices.forEach((addon: any) => {
          tableData.push([
            `   └─ ${addon.name}`,
            item.quantity.toString(),
            `$${addon.price.toFixed(2)}`,
            `$${(addon.price * item.quantity).toFixed(2)}`,
          ]);
        });
      }
    });

    autoTable(doc, {
      startY: 100,
      head: [["Description", "Qty", "Unit Price", "Total"]],
      body: tableData,
      theme: "striped",
      headStyles: { fillColor: [220, 38, 38], fontSize: 10 },
      styles: { fontSize: 9, cellPadding: 4 },
      columnStyles: {
        0: { cellWidth: 90 },
        1: { halign: "center" },
        2: { halign: "right" },
        3: { halign: "right" },
      },
    });

    // Final Summary Section
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    doc.setFont("helvetica", "bold");
    doc.text("Subtotal:", 140, finalY);
    doc.text(`$${order.totalPrice.toFixed(2)}`, 190, finalY, {
      align: "right",
    });
    doc.text("Shipping:", 140, finalY + 7);
    doc.text("FREE", 190, finalY + 7, { align: "right" });

    doc.setDrawColor(220, 38, 38);
    doc.line(140, finalY + 12, 190, finalY + 12);

    doc.setFontSize(12);
    doc.text("TOTAL:", 140, finalY + 20);
    doc.text(`$${order.totalPrice.toFixed(2)}`, 190, finalY + 20, {
      align: "right",
    });

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text("Thank you for choosing Tires Dash!", 105, 280, {
      align: "center",
    });

    doc.save(`TiresDash_Manifest_${order._id.slice(-8)}.pdf`);
    toast.success("Manifest exported successfully!");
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
    return <div className="p-10 text-center">Record not found.</div>;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0a0c10] text-gray-900 dark:text-slate-200 p-4 md:p-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* 🏁 Command Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-gray-100 dark:border-slate-800 pb-8">
          <div className="flex items-center gap-5">
            <Button
              isIconOnly
              variant="flat"
              onPress={() => router.back()}
              className="bg-gray-100 dark:bg-slate-900 rounded-2xl h-14 w-14">
              <ArrowLeft size={24} />
            </Button>
            <div>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter leading-none mb-2">
                Order <span className="text-rose-600">Details</span>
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
            className="bg-rose-600 text-white font-black uppercase italic rounded-2xl h-14 px-8 shadow-xl"
            startContent={<Download size={20} />}>
            Export Manifest
          </Button>
        </div>

        {/* ⚡ Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatusBox
            title="Operational Status"
            value={order.status}
            config={statusConfig[order.status.toLowerCase()]}
            icon={<Clock size={20} />}
          />
          <StatusBox
            title="Payment Settlement"
            value={order.payment?.paymentStatus || "PENDING"}
            config={
              order.payment?.paymentStatus === "completed"
                ? statusConfig.delivered
                : statusConfig.pending
            }
            icon={<CreditCard size={20} />}
          />
          <StatusBox
            title="Logistics Date"
            value={new Date(order.createdAt).toLocaleDateString()}
            sub={new Date(order.createdAt).toLocaleTimeString()}
            icon={<Calendar size={20} />}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* 📦 Cargo Section */}
          <div className="xl:col-span-8 space-y-6">
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[32px] overflow-hidden shadow-sm">
              <CardHeader className="bg-gray-50/50 dark:bg-slate-900/50 p-6 border-b border-gray-100 dark:border-slate-800">
                <h2 className="text-sm font-black uppercase italic flex items-center gap-2">
                  <Package
                    size={16}
                    className="text-rose-600"
                  />{" "}
                  Unit Breakdown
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
                        alt="item"
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="font-black uppercase italic text-gray-800 dark:text-white leading-tight truncate">
                          {item.name}
                        </h3>
                        <p className="font-black text-rose-600 italic text-xl">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">
                        Qty: {item.quantity} Units
                      </p>

                      {/* Services breakdown UI */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.installationFee > 0 && (
                          <div className="px-3 py-1 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 rounded-lg text-[10px] font-bold border border-emerald-200/50 dark:border-emerald-500/20 flex items-center gap-1">
                            <Wrench size={10} /> Installation Service ($
                            {item.installationFee})
                          </div>
                        )}
                        {item.addonServices?.map((a: any, i: number) => (
                          <div
                            key={i}
                            className="px-3 py-1 bg-blue-50 dark:bg-blue-500/10 text-blue-600 rounded-lg text-[10px] font-bold border border-blue-200/50 dark:border-blue-500/20">
                            + {a.name} (${a.price})
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardBody>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ContactCard
                title="Personnel"
                name={`${order.user.firstName} ${order.user.lastName}`}
                email={order.user.email}
                phone={order.user.phone}
              />
              <AddressCard
                title="Shipping Target"
                address={order.shippingAddress}
              />
            </div>
          </div>

          {/* 💰 Financial Blueprint */}
          <div className="xl:col-span-4">
            <Card className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 rounded-[32px] p-8 shadow-lg sticky top-8">
              <h3 className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-8 border-b pb-4">
                Financial Summary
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

// --- Helpers Components ---
const StatusBox = ({ title, value, config, sub, icon }: any) => (
  <div className="bg-white dark:bg-[#0f1115] p-6 rounded-[28px] border border-gray-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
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
    <div className="text-gray-200 dark:text-slate-800">{icon}</div>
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
    <div className="space-y-2">
      <p className="text-xs font-black text-gray-500 uppercase">{email}</p>
      <p className="text-xs font-black text-gray-500 uppercase">
        {phone || "No Phone"}
      </p>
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
      <p className="text-xs font-bold text-gray-500 uppercase">
        {address.city}, {address.state} {address.postalCode}
      </p>
      <p className="text-[10px] font-black text-rose-600 uppercase mt-4">
        {address.country}
      </p>
    </div>
  </Card>
);

// Simple substitutes for missing imports
function User(props: any) {
  return <Package {...props} />;
}

export default SingleOrderPage;
