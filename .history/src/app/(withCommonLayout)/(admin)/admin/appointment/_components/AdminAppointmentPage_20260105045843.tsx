"use client";

import React, { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Eye,
  Search,
  Calendar as CalendarIcon,
  Clock as ClockIcon,
  Trash2,
  User as UserIcon,
  Settings,
  AlertCircle,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/table";
import { Button } from "@heroui/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { Tooltip } from "@heroui/tooltip";
import { Input } from "@heroui/input";
import { Pagination } from "@heroui/pagination";
import { Select, SelectItem } from "@heroui/select";

import {
  useGetAppointments,
  useUpdateAppointment,
  useDeleteAppointment,
} from "@/src/hooks/appointment.hook";
import { EditIcon } from "@/src/icons";

export default function AppointmentTable() {
  const router = useRouter();
  const appointments = useGetAppointments(undefined);

  const updateMutation = useUpdateAppointment({
    onSuccess: () => {
      toast.success("Appointment updated successfully!");
      appointments.refetch();
    },
  });

  const deleteMutation = useDeleteAppointment({
    onSuccess: () => {
      toast.success("Appointment deleted successfully!");
      appointments.refetch();
    },
  });

  const list = useMemo(
    () => appointments?.data?.data || [],
    [appointments?.data]
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<any | null>(null);
  const [status, setStatus] = useState("pending");
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();

  // ✅ Filtering
  const filtered = useMemo(() => {
    if (!searchTerm) return list || [];
    const q = searchTerm.toLowerCase();
    return (list || []).filter((item: any) => {
      return (
        (item.status || "").toLowerCase().includes(q) ||
        (item.user?.firstName || "").toLowerCase().includes(q) ||
        (item.user?.lastName || "").toLowerCase().includes(q)
      );
    });
  }, [list, searchTerm]);

  // ✅ Pagination
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);
  const pages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));

  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return filtered.slice(start, end);
  }, [filtered, page, rowsPerPage]);

  // ✅ ✅ ✅ Handlers (Restored Original Logic) ✅ ✅ ✅
  const handleOpenEdit = (request: any) => {
    setSelectedRequest(request);
    setStatus(request.status || "pending");
    setDeleteConfirm(false);
    onOpen();
  };

  const handleUpdate = async () => {
    if (!selectedRequest) return;
    await updateMutation.mutateAsync({
      id: selectedRequest._id,
      data: { status },
    });
    onClose();
  };

  const handleDelete = async () => {
    if (!selectedRequest) return;
    await deleteMutation.mutateAsync(selectedRequest._id);
    onClose();
  };

  const renderCell = useCallback(
    (item: any, columnKey: string) => {
      switch (columnKey) {
        case "name":
          return (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 border border-indigo-500/20">
                <UserIcon size={14} />
              </div>
              <span className="text-sm font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
                {item.user?.firstName} {item.user?.lastName}
              </span>
            </div>
          );

        case "contact":
          return (
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
              {item.user?.phoneNumber || item.user?.email || "-"}
            </span>
          );

        case "date":
          return (
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
              <CalendarIcon
                size={12}
                className="text-indigo-500"
              />
              <span className="text-xs font-bold italic">
                {item.schedule?.date || "-"}
              </span>
            </div>
          );

        case "time":
          return (
            <div className="flex items-center gap-2 text-gray-400">
              <ClockIcon size={12} />
              <span className="text-[10px] font-bold uppercase">
                {item.schedule?.time || "-"}
              </span>
            </div>
          );

        case "status":
          const styles: any = {
            pending: "bg-amber-100 text-amber-700",
            confirmed: "bg-blue-100 text-blue-700",
            completed: "bg-green-100 text-green-700",
            cancelled: "bg-red-100 text-red-700",
          };
          return (
            <span
              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase italic tracking-widest border ${styles[item.status] || "bg-gray-100"}`}>
              {item.status}
            </span>
          );

        case "actions":
          return (
            <div className="flex items-center justify-center gap-3">
              <Tooltip content="View Manifest">
                <button
                  onClick={() => router.push(`/admin/appointment/${item._id}`)}
                  className="p-2 rounded-xl bg-blue-500/10 text-blue-500 hover:bg-blue-600 hover:text-white transition-all">
                  <Eye
                    size={16}
                    strokeWidth={2.5}
                  />
                </button>
              </Tooltip>
              <Tooltip content="Edit Phase">
                <button
                  onClick={() => handleOpenEdit(item)}
                  className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all">
                  <EditIcon className="h-4 w-4" />
                </button>
              </Tooltip>
              <Tooltip
                content="Purge Record"
                color="danger">
                <button
                  onClick={() => {
                    setSelectedRequest(item);
                    setDeleteConfirm(true);
                    onOpen();
                  }}
                  className="p-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-600 hover:text-white transition-all">
                  <Trash2
                    size={16}
                    strokeWidth={2.5}
                  />
                </button>
              </Tooltip>
            </div>
          );
        default:
          return item[columnKey];
      }
    },
    [router, onOpen]
  );

  const columns = [
    { name: "PERSONNEL", uid: "name" },
    { name: "COMM LINK", uid: "contact" },
    { name: "DATE", uid: "date" },
    { name: "TIME", uid: "time" },
    { name: "PHASE", uid: "status" },
    { name: "OPERATIONS", uid: "actions" },
  ];

  return (
    <div className="w-full space-y-8 pb-10">
      {/* 🏁 Command Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white dark:bg-[#0f1115] p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="space-y-1">
          <h2 className="text-2xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white">
            Appointment <span className="text-indigo-600">Forge</span>
          </h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">
            Inventory & Service Schedule
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <Input
            isClearable
            className="w-full sm:max-w-[300px]"
            placeholder="Search manifestations..."
            startContent={
              <Search
                size={18}
                className="text-indigo-500"
              />
            }
            value={searchTerm}
            onValueChange={setSearchTerm}
            variant="bordered"
            classNames={{
              inputWrapper: "rounded-2xl border-gray-100 dark:border-gray-800",
            }}
          />
          <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-900 p-1 rounded-2xl border border-gray-100 dark:border-gray-800">
            <span className="text-[10px] font-black uppercase text-gray-400 px-3">
              Rows
            </span>
            <select
              value={rowsPerPage}
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
              className="bg-transparent text-sm font-bold text-indigo-600 outline-none cursor-pointer pr-2">
              {[5, 10, 20, 50].map((n) => (
                <option
                  key={n}
                  value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 🛡️ Performance Grid */}
      <div className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden">
        <Table
          aria-label="Appointment Manifest Table"
          shadow="none"
          classNames={{
            table: "min-w-[800px]",
            th: "bg-gray-50/50 dark:bg-gray-900/50 text-gray-400 font-black uppercase italic tracking-widest text-[10px] py-5 border-b border-gray-100 dark:border-gray-800",
            td: "py-5 px-4 group-hover:bg-gray-50 dark:group-hover:bg-gray-900/30 transition-colors",
            tr: "group border-b border-gray-50 dark:border-gray-800/50 last:border-0",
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
          <TableBody
            items={items}
            isLoading={appointments.isLoading}
            loadingContent={
              <div className="font-black italic text-indigo-600">
                Syncing Database...
              </div>
            }>
            {(item: any) => (
              <TableRow key={item._id}>
                {(columnKey) => (
                  <TableCell>
                    {renderCell(item, columnKey as string) as React.ReactNode}
                  </TableCell>
                )}
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* 🕹️ Navigation Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 font-sans italic font-bold text-[11px] uppercase tracking-widest text-gray-400">
        <p>
          Scanning {items.length} of {filtered.length} Manifests
        </p>
        <Pagination
          isCompact
          showControls
          showShadow
          color="primary"
          page={page}
          total={pages}
          onChange={setPage}
          classNames={{
            cursor:
              "bg-indigo-600 text-white font-black italic shadow-lg shadow-indigo-600/30",
          }}
        />
      </div>

      {/* 📝 Restored Interaction Modal (Logic Fixed) */}
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        backdrop="blur"
        classNames={{
          base: "dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 rounded-[32px] p-2",
          header: "border-b border-gray-50 dark:border-gray-800/50",
        }}>
        <ModalContent>
          {(close) => (
            <>
              <ModalHeader className="flex items-center gap-3">
                <div
                  className={`p-2 rounded-xl ${deleteConfirm ? "bg-rose-500" : "bg-indigo-600"} text-white shadow-lg`}>
                  {deleteConfirm ? (
                    <AlertCircle size={20} />
                  ) : (
                    <Settings size={20} />
                  )}
                </div>
                <h3 className="text-xl font-black uppercase italic tracking-tighter">
                  {deleteConfirm ? "Terminate Record" : "Recalibrate Phase"}
                </h3>
              </ModalHeader>
              <ModalBody className="py-8">
                {deleteConfirm ? (
                  <p className="text-sm font-bold text-gray-500 uppercase leading-relaxed italic">
                    Warning: You are about to purge this mission manifest from
                    the grid. This action is irreversible.
                  </p>
                ) : (
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-gray-400 ml-1 italic tracking-widest">
                      Select Operational Phase
                    </p>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full h-14 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl px-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500 outline-none transition-all appearance-none">
                      <option value="pending">Pending Verification</option>
                      <option value="confirmed">Mission Confirmed</option>
                      <option value="completed">Objective Accomplished</option>
                      <option value="cancelled">Abort Mission</option>
                    </select>
                  </div>
                )}
              </ModalBody>
              <ModalFooter className="mt-4">
                <Button
                  variant="flat"
                  onPress={close}
                  className="rounded-xl font-bold uppercase text-[10px]">
                  Abort
                </Button>
                <Button
                  color={deleteConfirm ? "danger" : "primary"}
                  isLoading={
                    updateMutation.isPending || deleteMutation.isPending
                  }
                  onPress={deleteConfirm ? handleDelete : handleUpdate}
                  className={`rounded-xl font-black uppercase italic tracking-widest text-xs px-8 shadow-xl ${deleteConfirm ? "bg-rose-600" : "bg-indigo-600"}`}>
                  {deleteConfirm ? "Confirm Purge" : "Apply Calibration"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
