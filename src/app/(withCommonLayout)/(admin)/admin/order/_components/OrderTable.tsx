"use client";

import React, { useState, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Tooltip } from "@heroui/tooltip";
import { Select, SelectItem } from "@heroui/select";
import { Input } from "@heroui/input";
import { Pagination } from "@heroui/pagination";
import {
  Eye,
  Search,
  Filter,
  Calendar,
  User,
  DollarSign,
  CreditCard,
  Trash2,
  Package,
  CheckCircle2,
  Clock,
  Truck,
  AlertCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useUpdateOrderStatus } from "@/src/hooks/order.hook";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function OrderTable({
  orders,
  setSelectedOrder,
  onDeleteOpen,
}: any) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [filterValue, setFilterValue] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const rowsPerPage = 8;

  const { mutate: updateOrderStatus, isPending: isUpdatingStatus } =
    useUpdateOrderStatus({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_ORDERS"] });
        toast.success("Order deployment status updated!");
      },
    });

  // 🏎️ Premium Status Badges mapping
  const statusConfig: any = {
    pending: { color: "warning", icon: <Clock size={12} />, label: "Pending" },
    processing: {
      color: "primary",
      icon: <Package size={12} />,
      label: "Processing",
    },
    shipped: {
      color: "secondary",
      icon: <Truck size={12} />,
      label: "Shipped",
    },
    delivered: {
      color: "success",
      icon: <CheckCircle2 size={12} />,
      label: "Delivered",
    },
    cancelled: {
      color: "danger",
      icon: <AlertCircle size={12} />,
      label: "Cancelled",
    },
  };

  const filteredItems = useMemo(() => {
    let filtered = [...(orders?.data || [])];
    if (filterValue) {
      filtered = filtered.filter(
        (o) =>
          o.user?.firstName
            ?.toLowerCase()
            .includes(filterValue.toLowerCase()) ||
          o._id?.toLowerCase().includes(filterValue.toLowerCase())
      );
    }
    if (statusFilter !== "all")
      filtered = filtered.filter((o) => o.status === statusFilter);
    return filtered;
  }, [orders, filterValue, statusFilter]);

  const pages = Math.ceil(filteredItems.length / rowsPerPage);
  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredItems.slice(start, start + rowsPerPage);
  }, [page, filteredItems]);

  const ActionButtons = ({ order }: { order: any }) => (
    <div className="flex gap-3 justify-center items-center">
      <Tooltip
        content="Order Intelligence"
        color="foreground"
        closeDelay={0}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => router.push(`/admin/order/${order._id}`)}
          className="p-2 rounded-xl bg-blue-500/10 text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
          <Eye
            size={18}
            strokeWidth={2.5}
          />
        </motion.button>
      </Tooltip>
      <Tooltip
        content="Purge Order"
        color="danger"
        closeDelay={0}>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => {
            setSelectedOrder(order);
            onDeleteOpen();
          }}
          className="p-2 rounded-xl bg-rose-500/10 text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-sm">
          <Trash2
            size={18}
            strokeWidth={2.5}
          />
        </motion.button>
      </Tooltip>
    </div>
  );

  return (
    <div className="w-full space-y-6">
      {/* 🛠️ Modern Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-[#0f1115] p-4 rounded-[24px] border border-gray-100 dark:border-gray-800 shadow-sm">
        <Input
          isClearable
          className="w-full md:max-w-sm"
          placeholder="Search Order ID or Customer..."
          startContent={
            <Search
              size={18}
              className="text-rose-500"
            />
          }
          value={filterValue}
          onValueChange={(val) => {
            setFilterValue(val);
            setPage(1);
          }}
          classNames={{
            inputWrapper: "rounded-2xl border-gray-100 dark:border-gray-800",
          }}
        />
        <div className="flex items-center gap-3 w-full md:w-auto">
          <Select
            className="min-w-[160px]"
            placeholder="Filter Status"
            selectedKeys={[statusFilter]}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            classNames={{
              trigger: "rounded-2xl border-gray-100 dark:border-gray-800",
            }}>
            <SelectItem key="all">All Logs</SelectItem>
            {(Object as any).keys(statusConfig as any).map((key: any) => (
              <SelectItem
                key={key}
                textValue={statusConfig[key].label}>
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full bg-${statusConfig[key].color}`}
                  />
                  {statusConfig[key].label}
                </div>
              </SelectItem>
            ))}
          </Select>
        </div>
      </div>

      {/* 🖥️ Desktop Blueprint View */}
      <div className="hidden lg:block bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden">
        <Table
          aria-label="Orders Grid"
          shadow="none"
          classNames={{
            th: "bg-gray-50/50 dark:bg-gray-900/50 text-gray-400 font-black uppercase italic tracking-widest text-[10px] py-5 border-b border-gray-100 dark:border-gray-800",
            td: "py-5 px-4 font-medium text-sm border-b border-gray-50 dark:border-gray-800/50",
          }}>
          <TableHeader>
            <TableColumn>TRANSACTION</TableColumn>
            <TableColumn>PERSONNEL</TableColumn>
            <TableColumn>VALUATION</TableColumn>
            <TableColumn>PAYMENT STATUS</TableColumn>
            <TableColumn>DEPLOYMENT STATUS</TableColumn>
            <TableColumn align="center">OPERATIONS</TableColumn>
          </TableHeader>
          <TableBody items={items}>
            {(item: any) => (
              <TableRow
                key={item._id}
                className="group hover:bg-rose-50/20 dark:hover:bg-rose-950/5 transition-colors">
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-black italic uppercase tracking-tight text-rose-600 dark:text-rose-400 leading-none">
                      #{item._id.slice(-6).toUpperCase()}
                    </span>
                    <span className="text-[10px] font-bold text-gray-400 mt-1 flex items-center gap-1 uppercase tracking-widest">
                      <Calendar size={10} />{" "}
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[10px] font-black italic border border-gray-200 dark:border-gray-700">
                      {item.user?.firstName?.[0]}
                      {item.user?.lastName?.[0]}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900 dark:text-white leading-tight italic uppercase text-xs">
                        {item.user?.firstName} {item.user?.lastName}
                      </span>
                      <span className="text-[10px] text-gray-500 font-medium">
                        {item.user?.email}
                      </span>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center font-black italic text-gray-900 dark:text-white">
                    <DollarSign
                      size={14}
                      className="text-emerald-500"
                    />
                    <span className="text-base tracking-tighter">
                      {item.totalPrice?.toFixed(2)}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div
                    className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[9px] font-black uppercase italic border ${
                      item.payment?.paymentStatus?.toLowerCase() === "completed"
                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                        : "bg-amber-500/10 text-amber-600 border-amber-500/20"
                    }`}>
                    {item.payment?.paymentStatus || "PENDING"}
                  </div>
                </TableCell>
                <TableCell>
                  <Select
                    size="sm"
                    className="w-32"
                    selectedKeys={[item.status]}
                    onChange={(e) =>
                      updateOrderStatus({
                        id: item._id,
                        status: e.target.value,
                      })
                    }
                    isDisabled={isUpdatingStatus}
                    classNames={{
                      trigger:
                        "rounded-xl border-gray-100 dark:border-gray-800 h-9",
                    }}>
                    {Object.keys(statusConfig).map((key) => (
                      <SelectItem
                        key={key}
                        textValue={statusConfig[key].label}>
                        {statusConfig[key].label}
                      </SelectItem>
                    ))}
                  </Select>
                </TableCell>
                <TableCell>
                  <ActionButtons order={item} />
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* 📱 Card View for Smaller Screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-6">
        {items.map((order: any) => (
          <div
            key={order._id}
            className="bg-white dark:bg-[#0f1115] p-6 rounded-[28px] border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col gap-4">
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <span className="text-lg font-black italic uppercase tracking-tighter text-rose-600 leading-none">
                  #{order._id.slice(-6).toUpperCase()}
                </span>
                <span className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">
                  {new Date(order.createdAt).toLocaleDateString()}
                </span>
              </div>
              <ActionButtons order={order} />
            </div>
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-gray-50 dark:border-gray-800/50">
              <div className="space-y-1">
                <p className="text-[9px] font-bold text-gray-400 uppercase italic">
                  Personnel
                </p>
                <p className="text-xs font-black text-gray-700 dark:text-gray-200 uppercase truncate">
                  {order.user?.firstName}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] font-bold text-gray-400 uppercase italic">
                  Revenue
                </p>
                <p className="text-xs font-black text-emerald-600 italic">
                  ${order.totalPrice?.toFixed(2)}
                </p>
              </div>
            </div>
            <Select
              size="sm"
              label="Calibration Status"
              selectedKeys={[order.status]}
              onChange={(e) =>
                updateOrderStatus({ id: order._id, status: e.target.value })
              }
              isDisabled={isUpdatingStatus}
              classNames={{ trigger: "rounded-xl" }}>
              {Object.keys(statusConfig).map((key) => (
                <SelectItem key={key}>{statusConfig[key].label}</SelectItem>
              ))}
            </Select>
          </div>
        ))}
      </div>

      {/* 🕹️ Footer Pagination */}
      <div className="flex justify-center pt-10 pb-20">
        <Pagination
          isCompact
          showControls
          showShadow
          color="danger"
          radius="full"
          page={page}
          total={pages}
          onChange={setPage}
          classNames={{
            cursor:
              "bg-rose-600 text-white font-black italic shadow-lg shadow-rose-600/20",
          }}
        />
      </div>
    </div>
  );
}
