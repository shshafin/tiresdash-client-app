"use client";

import React, { useState, useMemo, useCallback } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Tooltip } from "@heroui/tooltip";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { Pagination } from "@heroui/pagination";
import jsPDF from "jspdf";
import {
  Download,
  Eye,
  Package,
  Search,
  Filter,
  Calendar,
  CreditCard,
  MoreVertical,
  Hash,
  ChevronRight,
  Mail,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// ✅ ✅ ✅ RESTORED: Your Original Full Invoice Generation Logic ✅ ✅ ✅
const generateInvoice = (order: any) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;

  // ===== HEADER =====
  doc.setFillColor(59, 130, 246);
  doc.rect(0, 0, pageWidth, 50, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Tiresdash", 20, 20);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Boynton Beach", 20, 28);
  doc.text("FL, USA | Phone: (561) 232-3230", 20, 34);
  doc.text("Email: info@tiresdash.com", 20, 40);

  doc.setFontSize(28);
  doc.setFont("helvetica", "bold");
  doc.text("INVOICE", pageWidth - 20, 20, { align: "right" });

  // ===== INVOICE BOX =====
  doc.setFillColor(248, 250, 252);
  doc.rect(pageWidth - 80, 25, 70, 40, "F");
  doc.setDrawColor(226, 232, 240);
  doc.rect(pageWidth - 80, 25, 70, 40, "S");

  const invoiceNumber = `INV-${order._id.slice(-6).toUpperCase()}`;
  const invoiceDate = new Date().toLocaleDateString();
  const dueDate = new Date(Date.now() + 30 * 86400000).toLocaleDateString();

  doc.setFontSize(10);
  doc.setTextColor(71, 85, 105);
  doc.setFont("helvetica", "bold");
  doc.text("Invoice #:", pageWidth - 75, 33);
  doc.text("Date:", pageWidth - 75, 40);
  doc.text("Due:", pageWidth - 75, 47);
  doc.text("Order ID:", pageWidth - 75, 54);

  doc.setTextColor(0, 0, 0);
  doc.setFont("helvetica", "normal");
  doc.text(invoiceNumber, pageWidth - 40, 33);
  doc.text(invoiceDate, pageWidth - 40, 40);
  doc.text(dueDate, pageWidth - 40, 47);
  doc.text(`#${order._id.slice(-6).toUpperCase()}`, pageWidth - 40, 54);

  // ===== BILL TO =====
  let y = 80;
  doc.setTextColor(59, 130, 246);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("BILL TO", 20, y);

  doc.setFillColor(248, 250, 252);
  doc.rect(20, y + 5, 85, 40, "F");
  doc.setDrawColor(226, 232, 240);
  doc.rect(20, y + 5, 85, 40, "S");

  doc.setFontSize(11);
  doc.setTextColor(0, 0, 0);
  y += 15;
  const customerName =
    order.user?.firstName && order.user?.lastName
      ? `${order.user.firstName} ${order.user.lastName}`
      : "Valued Customer";
  doc.text(customerName, 25, y);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  if (order.user?.email) {
    y += 6;
    doc.text(`Email: ${order.user.email}`, 25, y);
  }
  if (order.user?.phone) {
    y += 6;
    doc.text(`Phone: ${order.user.phone}`, 25, y);
  }

  // ===== SHIP TO =====
  if (order.shippingAddress) {
    doc.setTextColor(59, 130, 246);
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("SHIP TO", 120, 80);
    doc.setFillColor(248, 250, 252);
    doc.rect(120, 85, 75, 40, "F");
    doc.setDrawColor(226, 232, 240);
    doc.rect(120, 85, 75, 40, "S");

    let sy = 95;
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    if (order.shippingAddress.street) {
      doc.text(order.shippingAddress.street, 125, sy);
      sy += 5;
    }
    if (order.shippingAddress.city) {
      doc.text(order.shippingAddress.city, 125, sy);
      sy += 5;
    }
    if (order.shippingAddress.state) {
      doc.text(order.shippingAddress.state, 125, sy);
      sy += 5;
    }
    if (order.shippingAddress.postalCode) {
      doc.text(order.shippingAddress.postalCode, 125, sy);
      sy += 5;
    }
    if (order.shippingAddress.country) {
      doc.text(order.shippingAddress.country, 125, sy);
    }
  }

  // ===== ORDER DETAILS =====
  y = 140;
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(59, 130, 246);
  doc.text("ORDER DETAILS", 20, y);
  y += 8;

  doc.setFillColor(59, 130, 246);
  doc.rect(20, y, pageWidth - 40, 10, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.text("Description", 25, y + 7);
  doc.text("Qty", pageWidth - 80, y + 7, { align: "center" });
  doc.text("Unit Price", pageWidth - 50, y + 7, { align: "center" });
  doc.text("Total", pageWidth - 25, y + 7, { align: "right" });

  y += 16;
  doc.setFont("helvetica", "normal");
  doc.setTextColor(0, 0, 0);
  let subtotal = 0;

  order.items?.forEach((item: any, i: number) => {
    const itemTotal = item.quantity * item.price;
    subtotal += itemTotal;
    if (i % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(20, y - 6, pageWidth - 40, 8, "F");
    }
    doc.text(item.name, 25, y);
    doc.text(item.quantity.toString(), pageWidth - 80, y, { align: "center" });
    doc.text(`$${item.price.toFixed(2)}`, pageWidth - 50, y, {
      align: "center",
    });
    doc.text(`$${itemTotal.toFixed(2)}`, pageWidth - 25, y, { align: "right" });
    y += 8;
  });

  // Totals
  y += 10;
  doc.line(20, y, pageWidth - 20, y);
  y += 10;
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  doc.text("Subtotal:", pageWidth - 60, y);
  doc.text(`$${subtotal.toFixed(2)}`, pageWidth - 25, y, { align: "right" });
  y += 6;
  doc.text("Tax (8%):", pageWidth - 60, y);
  doc.text(`$${tax.toFixed(2)}`, pageWidth - 25, y, { align: "right" });
  y += 10;
  doc.setFillColor(59, 130, 246);
  doc.rect(pageWidth - 70, y - 6, 65, 10, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.text("TOTAL:", pageWidth - 65, y);
  doc.text(`$${total.toFixed(2)}`, pageWidth - 25, y, { align: "right" });

  // ===== FOOTER =====
  const footerY = pageHeight - 30;
  doc.setDrawColor(59, 130, 246);
  doc.line(20, footerY, pageWidth - 20, footerY);
  doc.text("THANK YOU FOR YOUR BUSINESS!", pageWidth / 2, footerY + 8, {
    align: "center",
  });
  doc.save(`Invoice_${order._id.slice(-6).toUpperCase()}.pdf`);
};

export const columns = [
  { name: "MANIFEST ID", uid: "orderId" },
  { name: "VALUATION", uid: "totalPrice" },
  { name: "PAYMENT STATUS", uid: "paymentStatus" },
  { name: "DEPLOYMENT", uid: "status" },
  { name: "TIMELINE", uid: "createdAt" },
  { name: "ACTIONS", uid: "actions" },
];

export default function OrderTable({ orders }: any) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const rowsPerPage = 7;

  const filteredOrders = useMemo(() => {
    let result = [...(orders?.data || [])];
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (o) =>
          o._id.toLowerCase().includes(q) ||
          o.user?.email?.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all")
      result = result.filter((o) => o.status === statusFilter);
    return result;
  }, [orders, searchTerm, statusFilter]);

  const pages = Math.ceil(filteredOrders.length / rowsPerPage);
  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredOrders.slice(start, start + rowsPerPage);
  }, [page, filteredOrders]);

  const renderCell = useCallback(
    (order: any, columnKey: string) => {
      switch (columnKey) {
        case "orderId":
          return (
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <Hash
                  size={14}
                  className="text-rose-500"
                />
                <span className="font-black italic uppercase tracking-tighter text-gray-900 dark:text-white">
                  {order._id.slice(-8).toUpperCase()}
                </span>
              </div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                Unit ID: {order._id.slice(0, 8)}
              </span>
            </div>
          );
        case "totalPrice":
          return (
            <div className="flex flex-col">
              <span className="font-black text-lg italic text-gray-900 dark:text-white">
                ${order.totalPrice?.toFixed(2)}
              </span>
              <span className="text-[10px] font-bold text-emerald-500 uppercase mt-1 flex items-center gap-1">
                <Package size={10} /> {order.totalItems} Units
              </span>
            </div>
          );
        case "paymentStatus":
          return (
            <Chip
              variant="dot"
              color={
                order.payment?.paymentStatus?.toLowerCase() === "completed"
                  ? "success"
                  : "warning"
              }
              className="font-black uppercase italic text-[10px] border-none px-0">
              {order.payment?.paymentStatus || "PENDING"}
            </Chip>
          );
        case "status":
          const statusMap: any = {
            pending: "warning",
            processing: "primary",
            shipped: "secondary",
            delivered: "success",
            cancelled: "danger",
          };
          return (
            <Chip
              size="sm"
              variant="flat"
              color={statusMap[order.status?.toLowerCase()] || "default"}
              className="font-black uppercase italic text-[10px] rounded-lg px-3">
              {order.status}
            </Chip>
          );
        case "createdAt":
          return (
            <div className="flex items-center gap-3 text-gray-500 dark:text-gray-400">
              <Calendar
                size={14}
                className="text-rose-500"
              />
              <span className="text-xs font-bold uppercase italic">
                {new Date(order.createdAt).toLocaleDateString()}
              </span>
            </div>
          );
        case "actions":
          return (
            <div className="flex items-center gap-2 justify-center">
              <Tooltip content="Analyze Details">
                <Button
                  isIconOnly
                  size="sm"
                  variant="flat"
                  className="bg-indigo-500/10 text-indigo-600 rounded-xl"
                  onPress={() => router.push(`/profile/order/${order._id}`)}>
                  <Eye
                    size={16}
                    strokeWidth={2.5}
                  />
                </Button>
              </Tooltip>
              <Tooltip content="Download Manifest">
                <Button
                  isIconOnly
                  size="sm"
                  variant="flat"
                  className="bg-emerald-500/10 text-emerald-600 rounded-xl"
                  onPress={() => generateInvoice(order)}>
                  <Download
                    size={16}
                    strokeWidth={2.5}
                  />
                </Button>
              </Tooltip>
            </div>
          );
        default:
          return null;
      }
    },
    [router]
  );

  return (
    <div className="w-full space-y-6">
      {/* Search & Filter UI (Compact) */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50 dark:bg-slate-900/50 p-4 rounded-[28px] border border-gray-100 dark:border-slate-800">
        <Input
          isClearable
          className="w-full md:max-w-md"
          placeholder="Search by ID or Credentials..."
          startContent={
            <Search
              size={18}
              className="text-rose-500"
            />
          }
          value={searchTerm}
          onValueChange={(v) => {
            setSearchTerm(v);
            setPage(1);
          }}
        />
        <Dropdown>
          <DropdownTrigger>
            <Button
              variant="flat"
              startContent={<Filter size={16} />}
              className="font-black uppercase italic text-xs tracking-widest rounded-2xl bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 h-12">
              {statusFilter === "all" ? "Live Grid" : statusFilter}
            </Button>
          </DropdownTrigger>
          <DropdownMenu
            variant="faded"
            onAction={(k) => {
              setStatusFilter(k as string);
              setPage(1);
            }}>
            <DropdownItem key="all">Show All</DropdownItem>
            <DropdownItem key="pending">Pending</DropdownItem>
            <DropdownItem key="delivered">Delivered</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </div>

      <div className="hidden xl:block overflow-hidden">
        <Table
          aria-label="Order Terminal"
          shadow="none"
          classNames={{
            th: "bg-transparent text-gray-400 font-black uppercase italic tracking-widest text-[10px] py-5 border-b border-gray-50 dark:border-slate-800",
            td: "py-5 px-4 font-medium text-sm border-b border-gray-50 dark:border-slate-800/50",
          }}>
          <TableHeader columns={columns}>
            {(column) => (
              <TableColumn
                key={column.uid}
                align={column.uid === "actions" ? "center" : "start"}>
                {column.name}
              </TableColumn>
            )}
          </TableHeader>
          <TableBody items={items}>
            {(item: any) => (
              <TableRow key={item._id}>
                {(columnKey) => (
                  <TableCell>{renderCell(item, columnKey as string)}</TableCell>
                )}
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
        {items.map((order: any) => (
          <Card
            key={order._id}
            className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-slate-800 p-2">
            <CardHeader className="flex justify-between items-center p-4 pb-2">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-rose-600 rounded-xl text-white">
                  <Package size={18} />
                </div>
                <span className="font-black italic uppercase text-gray-800 dark:text-white leading-none">
                  #{order._id.slice(-6).toUpperCase()}
                </span>
              </div>
              <div
                className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase italic border ${order.status === "delivered" ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"}`}>
                {order.status}
              </div>
            </CardHeader>
            <CardBody className="p-4 pt-2 space-y-4">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase italic">
                    Deployment Date
                  </p>
                  <p className="text-xs font-black text-gray-600 dark:text-gray-300 italic uppercase">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gray-400 uppercase italic">
                    Total Valuation
                  </p>
                  <p className="text-2xl font-black text-rose-600 italic tracking-tighter leading-none mt-1">
                    ${order.totalPrice?.toFixed(2)}
                  </p>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button
                  className="flex-1 rounded-2xl bg-indigo-600 text-white font-black uppercase italic text-[10px] h-11"
                  onPress={() => router.push(`/profile/order/${order._id}`)}>
                  Analyze <ChevronRight size={14} />
                </Button>
                <Button
                  isIconOnly
                  className="rounded-2xl bg-gray-100 dark:bg-slate-800 text-gray-500 h-11 w-12"
                  onPress={() => generateInvoice(order)}>
                  <Download size={16} />
                </Button>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="flex justify-center pt-8 pb-12">
        <Pagination
          isCompact
          showControls
          showShadow
          color="danger"
          radius="full"
          page={page}
          total={pages}
          onChange={setPage}
        />
      </div>
    </div>
  );
}
