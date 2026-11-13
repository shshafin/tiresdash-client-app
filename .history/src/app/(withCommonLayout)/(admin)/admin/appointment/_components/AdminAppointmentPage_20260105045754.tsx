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
  Filter,
  CheckCircle2,
  XCircle,
  AlertCircle,
  MoreVertical,
  Settings,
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
      toast.success("Deployment status calibrated!");
      appointments.refetch();
    },
  });

  const deleteMutation = useDeleteAppointment({
    onSuccess: () => {
      toast.error("Appointment purged from system.");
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

  // ✅ Optimized Filtering Logic
  const filtered = useMemo(() => {
    let result = [...list];
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (item: any) =>
          (item.user?.firstName || "").toLowerCase().includes(q) ||
          (item.user?.lastName || "").toLowerCase().includes(q) ||
          (item.status || "").toLowerCase().includes(q)
      );
    }
    return result;
  }, [list, searchTerm]);

  // ✅ Pagination State
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const pages = Math.ceil(filtered.length / rowsPerPage) || 1;

  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filtered.slice(start, start + rowsPerPage);
  }, [filtered, page, rowsPerPage]);

  // ✅ Performance: Callback for rendering cells
  const renderCell = useCallback(
    (item: any, columnKey: string) => {
      switch (columnKey) {
        case "name":
          return (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600 border border-indigo-500/20">
                <UserIcon size={14} />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
                  {item.user?.firstName} {item.user?.lastName}
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  Personnel
                </span>
              </div>
            </div>
          );

        case "contact":
          return (
            <span className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">
              {item.user?.phoneNumber || item.user?.email || "N/A"}
            </span>
          );

        case "schedule":
          return (
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <CalendarIcon
                  size={12}
                  className="text-indigo-500"
                />
                <span className="text-xs font-bold italic">
                  {item.schedule?.date || "TBD"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <ClockIcon size={12} />
                <span className="text-[10px] font-bold uppercase">
                  {item.schedule?.time || "--:--"}
                </span>
              </div>
            </div>
          );

        case "status":
          const statusStyles: any = {
            pending: "bg-amber-500/10 text-amber-600 border-amber-500/20",
            confirmed: "bg-blue-500/10 text-blue-600 border-blue-500/20",
            completed:
              "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
            cancelled: "bg-rose-500/10 text-rose-600 border-rose-500/20",
          };
          return (
            <div
              className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase italic tracking-widest border ${statusStyles[item.status] || "bg-gray-100"}`}>
              {item.status}
            </div>
          );

        case "actions":
          return (
            <div className="flex items-center justify-center gap-3">
              <Tooltip
                content="Analyze Details"
                closeDelay={0}>
                <button
                  onClick={() => router.push(`/admin/appointment/${item._id}`)}
                  className="p-2 rounded-xl bg-blue-500/10 text-blue-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                  <Eye
                    size={16}
                    strokeWidth={2.5}
                  />
                </button>
              </Tooltip>
              <Tooltip
                content="Modify Status"
                closeDelay={0}>
                <button
                  onClick={() => {
                    setSelectedRequest(item);
                    setStatus(item.status);
                    setDeleteConfirm(false);
                    onOpen();
                  }}
                  className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all shadow-sm">
                  <EditIcon className="w-4 h-4" />
                </button>
              </Tooltip>
              <Tooltip
                content="Terminate"
                color="danger"
                closeDelay={0}>
                <button
                  onClick={() => {
                    setSelectedRequest(item);
                    setDeleteConfirm(true);
                    onOpen();
                  }}
                  className="p-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-600 hover:text-white transition-all shadow-sm">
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
    { name: "SIGNAL / COMM", uid: "contact" },
    { name: "SCHEDULE", uid: "schedule" },
    { name: "STATUS", uid: "status" },
    { name: "OPERATIONS", uid: "actions" },
  ];

  return (
    <div className="w-full space-y-8 pb-20">
      {/* 🏁 Header & Control Center */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white dark:bg-[#0f1115] p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/20 dark:shadow-none">
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Appointment <span className="text-indigo-600">Forge</span>
          </h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] italic">
            Operational Logistics & Scheduling
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <Input
            isClearable
            className="w-full sm:max-w-[300px]"
            placeholder="Search manifests..."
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
              inputWrapper: "rounded-2xl border-gray-200 dark:border-gray-800",
            }}
          />
          <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-900 p-1 rounded-2xl border border-gray-100 dark:border-gray-800">
            <span className="text-[10px] font-black uppercase text-gray-400 px-3 italic">
              Rows
            </span>
            <select
              value={rowsPerPage}
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
              className="bg-transparent text-sm font-bold text-indigo-600 outline-none pr-2 cursor-pointer">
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

      {/* 🛡️ Performance Table */}
      <div className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden transition-all hover:shadow-indigo-500/5">
        <Table
          aria-label="Appointments Manifest"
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
            loadingContent={
              <div className="font-black italic uppercase text-indigo-600 animate-pulse">
                Syncing Database...
              </div>
            }
            emptyContent={
              list.length === 0
                ? "No Active Missions Found"
                : "Search Query Returned Void"
            }
            isLoading={appointments.isLoading}>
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

      {/* 🕹️ Footer Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 font-sans italic font-bold text-[11px] uppercase tracking-widest text-gray-400">
        <p>
          Tracking {items.length} of {filtered.length} Appointments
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

      {/* 📝 Interaction Modals */}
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
                  className={`p-2 rounded-xl ${deleteConfirm ? "bg-rose-500 text-white" : "bg-indigo-600 text-white"} shadow-lg shadow-current/20`}>
                  {deleteConfirm ? (
                    <AlertCircle size={20} />
                  ) : (
                    <Settings size={20} />
                  )}
                </div>
                <h3 className="text-xl font-black uppercase italic tracking-tighter">
                  {deleteConfirm ? "Terminate Mission" : "Calibrate Status"}
                </h3>
              </ModalHeader>
              <ModalBody className="py-8">
                {deleteConfirm ? (
                  <div className="space-y-4 text-center">
                    <p className="text-sm font-bold text-gray-500 uppercase leading-relaxed italic">
                      Warning: You are about to purge this appointment from the
                      operational grid. This action is irreversible.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-gray-400 ml-1 italic tracking-widest">
                      Select Operational Phase
                    </p>
                    <Select
                      variant="bordered"
                      selectedKeys={[status]}
                      onChange={(e) => setStatus(e.target.value)}
                      classNames={{
                        trigger:
                          "h-14 rounded-2xl border-gray-100 dark:border-gray-800 focus-within:!border-indigo-500",
                      }}>
                      <SelectItem
                        key="pending"
                        textValue="Pending Verification">
                        Pending Verification
                      </SelectItem>
                      <SelectItem
                        key="confirmed"
                        textValue="Mission Confirmed">
                        Mission Confirmed
                      </SelectItem>
                      <SelectItem
                        key="completed"
                        textValue="Objective Accomplished">
                        Objective Accomplished
                      </SelectItem>
                      <SelectItem
                        key="cancelled"
                        textValue="Abort Mission">
                        Abort Mission
                      </SelectItem>
                    </Select>
                  </div>
                )}
              </ModalBody>
              <ModalFooter className="mt-4">
                <Button
                  variant="flat"
                  onPress={close}
                  className="rounded-xl font-bold uppercase text-[10px] tracking-widest">
                  Abort
                </Button>
                <Button
                  color={deleteConfirm ? "danger" : "primary"}
                  isLoading={
                    updateMutation.isPending || deleteMutation.isPending
                  }
                  onPress={deleteConfirm ? handleDelete : handleUpdate}
                  className={`rounded-xl font-black uppercase italic tracking-widest text-xs px-8 shadow-xl ${deleteConfirm ? "bg-rose-600 shadow-rose-600/20" : "bg-indigo-600 shadow-indigo-600/20"}`}>
                  {deleteConfirm ? "Confirm Terminate" : "Apply Calibration"}
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
