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
import {
  Download,
  Eye,
  Package,
  Search,
  Filter,
  Calendar,
  CreditCard,
  MoreVertical,
  Building2,
  Hash,
  ArrowRightLeft,
  ChevronRight,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

// --- আগের generateInvoice ফাংশনটি এখানে থাকবে (অপরিবর্তিত) ---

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

  // 🏎️ Performance: Memoized Filtering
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

    if (statusFilter !== "all") {
      result = result.filter((o) => o.status === statusFilter);
    }

    return result;
  }, [orders, searchTerm, statusFilter]);

  // 📊 Pagination Logic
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
              <span className="font-black text-lg italic text-gray-900 dark:text-white leading-none">
                ${order.totalPrice?.toFixed(2)}
              </span>
              <span className="text-[10px] font-bold text-emerald-500 uppercase mt-1 flex items-center gap-1">
                <Package size={10} /> {order.totalItems} Units
              </span>
            </div>
          );

        case "paymentStatus":
          const isPaid =
            order.payment?.paymentStatus?.toLowerCase() === "completed";
          return (
            <Chip
              variant="dot"
              color={isPaid ? "success" : "warning"}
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
              <div className="flex flex-col">
                <span className="text-xs font-bold uppercase italic">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
                <span className="text-[9px] font-medium opacity-60 uppercase">
                  {new Date(order.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          );

        case "actions":
          return (
            <div className="flex items-center gap-2 justify-center">
              <Tooltip content="Order Intelligence">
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
              <Tooltip content="Invoice Manifest">
                <Button
                  isIconOnly
                  size="sm"
                  variant="flat"
                  className="bg-emerald-500/10 text-emerald-600 rounded-xl"
                  // onPress={() => generateInvoice(order)}
                >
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
      {/* 🛠️ Dynamic Control Bar */}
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
          classNames={{
            inputWrapper:
              "bg-white dark:bg-[#0f1115] rounded-2xl border-gray-100 dark:border-slate-800 shadow-sm",
          }}
        />

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Dropdown>
            <DropdownTrigger>
              <Button
                variant="flat"
                startContent={<Filter size={16} />}
                className="font-black uppercase italic text-xs tracking-widest rounded-2xl bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-slate-800 h-12 flex-1 md:flex-none">
                {statusFilter === "all" ? "Live Grid" : statusFilter}
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              aria-label="Status Filter"
              variant="faded"
              onAction={(key) => {
                setStatusFilter(key as string);
                setPage(1);
              }}>
              <DropdownItem key="all">Show All</DropdownItem>
              <DropdownItem key="pending">Pending</DropdownItem>
              <DropdownItem key="processing">Processing</DropdownItem>
              <DropdownItem key="delivered">Delivered</DropdownItem>
              <DropdownItem key="cancelled">Cancelled</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>

      {/* 🖥️ Table View (Desktop) */}
      <div className="hidden xl:block overflow-hidden">
        <Table
          aria-label="Order Terminal"
          shadow="none"
          classNames={{
            th: "bg-transparent text-gray-400 font-black uppercase italic tracking-widest text-[10px] py-5 border-b border-gray-50 dark:border-slate-800",
            td: "py-5 px-4 font-medium text-sm border-b border-gray-50 dark:border-slate-800/50",
            tr: "group hover:bg-gray-50 dark:hover:bg-slate-900/30 transition-colors",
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

      {/* 📱 Card View (Mobile/Tablet) */}
      <div className="xl:hidden grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
        <AnimatePresence mode="popLayout">
          {items.map((order: any) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={order._id}>
              <Card
                isPressable
                onPress={() => router.push(`/profile/order/${order._id}`)}
                className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all p-2">
                <CardHeader className="flex justify-between items-center p-4 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-rose-600 rounded-xl text-white shadow-lg shadow-rose-600/20">
                      <Package size={18} />
                    </div>
                    <span className="font-black italic uppercase text-gray-800 dark:text-white leading-none">
                      #{order._id.slice(-6).toUpperCase()}
                    </span>
                  </div>
                  <div
                    className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase italic border ${
                      order.status === "delivered"
                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                        : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                    }`}>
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
                      onPress={() =>
                        router.push(`/profile/order/${order._id}`)
                      }>
                      Analyze <ChevronRight size={14} />
                    </Button>
                    <Button
                      isIconOnly
                      className="rounded-2xl bg-gray-100 dark:bg-slate-800 text-gray-500 h-11 w-12"
                      // onPress={() => generateInvoice(order)}
                    >
                      <Download size={16} />
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 🕹️ Footer Pagination */}
      {pages > 1 && (
        <div className="flex justify-center pt-8 pb-12">
          <Pagination
            isCompact
            showControls
            showShadow
            color="danger"
            page={page}
            total={pages}
            onChange={setPage}
            classNames={{
              cursor:
                "bg-rose-600 text-white font-black italic shadow-lg shadow-rose-600/30",
            }}
          />
        </div>
      )}
    </div>
  );
}
