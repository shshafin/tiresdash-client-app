"use client";

import React, { useCallback, useMemo, useState } from "react";
import React, { useCallback, useMemo, useState } from "react";

import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";

import { Button } from "@heroui/button";

import { Input, Textarea } from "@heroui/input";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";

import { Chip } from "@heroui/chip";

import { User } from "@heroui/user";

import { Spinner } from "@heroui/spinner";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/modal";
import {
  Search,
  Eye,
  Edit3,
  Trash2,
  Calendar,
  ChevronDown,
  Car,
  Mail,
  ShieldAlert, // ✅ এডেড ফর ডিলিট মোডাল
} from "lucide-react";
import {
  useGetAllFleetAppointments,
  useUpdateAppointmentStatus,
  useUpdateFleetManifest,
  useDeleteFleetAppointment,
} from "@/src/hooks/fleetAppointments.hook";
import FleetAppointmentDetail from "./FleetAppointmentDetail";
import { Tooltip } from "@heroui/tooltip";

const statusColorMap: any = {
  Pending: "warning",
  Confirmed: "primary",
  Completed: "success",
  Cancelled: "danger",
};

export default function FleetAppointmentsTable() {
  const { data: apts, isLoading, refetch } = useGetAllFleetAppointments();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedApt, setSelectedApt] = useState<any>(null);
  const [appointmentToDelete, setAppointmentToDelete] = useState<string | null>(
    null
  );

  const {
    isOpen: isDetailsOpen,
    onOpen: onDetailsOpen,
    onClose: onDetailsClose,
  } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onClose: onDeleteClose,
  } = useDisclosure();
  const {
    isOpen: isRefOpen,
    onOpen: onRefOpen,
    onClose: onRefClose,
  } = useDisclosure();

  const [refForm, setRefForm] = useState({ phone: "", email: "", note: "" });

  // 🚀 Mutations
  const updateStatus = useUpdateAppointmentStatus();
  const deleteApt = useDeleteFleetAppointment();
  const updateManifest = useUpdateFleetManifest();

  // 🗑️ Delete Handler Fix
  const handleDeleteConfirm = () => {
    if (appointmentToDelete) {
      deleteApt.mutate(appointmentToDelete, {
        onSuccess: () => {
          onDeleteClose();
          setAppointmentToDelete(null);
          refetch();
        },
      });
    }
  };

  // 📞 Ref Update Fix (Ensuring state consistency)
  const handleRefUpdate = () => {
    if (!selectedApt?._id) return;
    updateManifest.mutate(
      {
        id: selectedApt._id,
        payload: { fleetRef: refForm },
      },
      {
        onSuccess: () => {
          onRefClose();
          refetch(); // ✅ শুধু ডাটা ফেচ করবে, স্টেট ক্লিনিং এর ঝামেলা করবে না
        },
      }
    );
  };

  // 🔍 Filtering & Searching Logic
  const filteredItems = useMemo(() => {
    const allData = apts?.data || [];
    let filtered = [...allData];

    if (search) {
      filtered = filtered.filter(
        (a) =>
          a.vehicles?.some((v: any) =>
            v.licensePlate.toLowerCase().includes(search.toLowerCase())
          ) ||
          a.fleetUser?.name?.toLowerCase().includes(search.toLowerCase()) ||
          a.address.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (statusFilter !== "all")
      filtered = filtered.filter((a) => a.status === statusFilter);
    return filtered;
  }, [apts, search, statusFilter]);

  // 📄 Pagination Logic
  const rowsPerPage = 10;
  const pages = Math.ceil(filteredItems.length / rowsPerPage);
  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return filteredItems.slice(start, end);
  }, [page, filteredItems]);

  const renderCell = useCallback(
    (apt: any, key: React.Key) => {
      switch (key) {
        case "vehicle":
          return (
            <User
              avatarProps={{
                radius: "lg",
                className: "bg-rose-50 text-rose-600",
                icon: <Car size={16} />,
              }}
              name={
                <span className="font-black italic uppercase text-xs">
                  {apt.vehicles?.[0]?.make} {apt.vehicles?.[0]?.model}
                </span>
              }
              description={
                <span className="text-[10px] text-rose-600 font-bold">
                  {apt.vehicles?.[0]?.licensePlate}{" "}
                  {apt.vehicles?.length > 1 && `(+${apt.vehicles.length - 1})`}
                </span>
              }
            />
          );
        case "fleet_user":
          return (
            <div className="flex flex-col min-w-[120px]">
              <p className="text-[10px] font-black uppercase italic leading-none">
                {apt.fleetUser?.name || "Official Fleet"}
              </p>
              <div className="flex items-center gap-1 mt-1 text-[9px] text-default-400">
                <Mail size={10} /> {apt.fleetUser?.email}
              </div>
            </div>
          );
        case "status":
          return (
            <Dropdown>
              <DropdownTrigger>
                <Chip
                  className="cursor-pointer font-black italic text-[9px] h-6"
                  color={statusColorMap[apt.status]}
                  size="sm"
                  variant="flat"
                  endContent={<ChevronDown size={10} />}>
                  {apt.status}
                </Chip>
              </DropdownTrigger>
              <DropdownMenu
                onAction={(k: any) =>
                  updateStatus.mutate({ id: apt._id, status: k as string })
                }>
                {Object.keys(statusColorMap).map((s) => (
                  <DropdownItem key={s}>{s}</DropdownItem>
                ))}
              </DropdownMenu>
            </Dropdown>
          );
        case "contact":
          return apt.fleetRef?.email ? (
            <div className="flex flex-col">
              <p className="text-[10px] font-bold text-blue-600 uppercase leading-none">
                REF: {apt.fleetRef.email.split("@")[0]}
              </p>
              <p className="text-[9px] text-default-400 mt-1 font-bold">
                {apt.fleetRef.phone}
              </p>
            </div>
          ) : (
            <Button
              size="sm"
              variant="flat"
              className="h-6 text-[8px] font-black uppercase italic"
              onPress={() => {
                setSelectedApt(apt);
                setRefForm({ phone: "", email: "", note: "" });
                onRefOpen();
              }}>
              + Assign Ref
            </Button>
          );
        case "actions":
          return (
            <div className="flex gap-1 justify-center">
              <Tooltip content="Details">
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  onPress={() => {
                    setSelectedApt(apt);
                    onDetailsOpen();
                  }}>
                  <Eye
                    size={16}
                    className="text-default-400"
                  />
                </Button>
              </Tooltip>
              <Tooltip content="Edit Contact">
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  onPress={() => {
                    setSelectedApt(apt);
                    setRefForm({
                      phone: apt.fleetRef?.phone || "",
                      email: apt.fleetRef?.email || "",
                      note: apt.fleetRef?.note || "",
                    });
                    onRefOpen();
                  }}>
                  <Edit3
                    size={16}
                    className="text-primary"
                  />
                </Button>
              </Tooltip>
              <Tooltip
                content="Delete"
                color="danger">
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  onPress={() => {
                    setAppointmentToDelete(apt._id);
                    onDeleteOpen();
                  }}>
                  <Trash2
                    size={16}
                    className="text-danger"
                  />
                </Button>
              </Tooltip>
            </div>
          );
        default:
          return null;
      }
    },
    [updateStatus, onDetailsOpen, onRefOpen, onDeleteOpen]
  );

  if (isLoading)
    return (
      <div className="flex justify-center py-40">
        <Spinner
          color="danger"
          label="Syncing Logistics..."
        />
      </div>
    );

  return (
    <div className="p-4 space-y-6 animate-in fade-in duration-700 max-w-full overflow-hidden">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 bg-white dark:bg-[#0f1115] p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-sm">
        <div>
          <h1 className="text-2xl font-black italic uppercase tracking-tighter leading-none">
            Fleet <span className="text-rose-600">Deployments</span>
          </h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
            Logistics Control Center
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Input
            placeholder="Search Plate/User/Address..."
            value={search}
            onValueChange={setSearch}
            variant="flat"
            radius="lg"
            className="w-full sm:w-64"
            startContent={
              <Search
                size={16}
                className="text-default-300"
              />
            }
          />
          <Dropdown>
            <DropdownTrigger>
              <Button
                variant="flat"
                radius="lg"
                endContent={<ChevronDown size={16} />}
                className="font-bold uppercase italic text-xs">
                Filter: {statusFilter}
              </Button>
            </DropdownTrigger>
            <DropdownMenu onAction={(k: any) => setStatusFilter(k as string)}>
              <DropdownItem key="all">All Units</DropdownItem>
              <DropdownItem key="Pending">Pending</DropdownItem>
              <DropdownItem key="Confirmed">Confirmed</DropdownItem>
              <DropdownItem key="Completed">Completed</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>

      {/* Table Container with Overflow Handling */}
      <div className="rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm bg-white dark:bg-[#0f1115] overflow-hidden">
        <div className="overflow-x-auto min-w-full">
          <Table
            aria-label="Fleet Deployments"
            shadow="none"
            classNames={{
              th: "bg-gray-50/50 dark:bg-black/20 py-5 px-6 font-black italic uppercase text-[10px] text-default-500",
              td: "py-4 px-6 border-b border-divider/50 last:border-none",
            }}
            bottomContent={
              pages > 1 && (
                <div className="flex w-full justify-center p-4">
                  <Pagination
                    isCompact
                    showControls
                    showBlur
                    color="danger"
                    page={page}
                    total={pages}
                    onChange={setPage}
                  />
                </div>
              )
            }>
            <TableHeader
              columns={[
                { name: "VEHICLE", uid: "vehicle" },
                { name: "FLEET USER", uid: "fleet_user" },
                { name: "STATUS", uid: "status" },
                { name: "MANIFEST REF", uid: "contact" },
                { name: "ACTIONS", uid: "actions" },
              ]}>
              {(col: any) => (
                <TableColumn
                  key={col.uid}
                  align={col.uid === "actions" ? "center" : "start"}>
                  {col.name}
                </TableColumn>
              )}
            </TableHeader>
            <TableBody
              items={items}
              emptyContent="No fleet manifests found.">
              {(item: any) => (
                <TableRow
                  key={item._id}
                  className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                  {(key: any) => <TableCell>{renderCell(item, key)}</TableCell>}
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      <FleetAppointmentDetail
        isOpen={isDetailsOpen}
        onClose={onDetailsClose}
        appointment={selectedApt}
      />

      {/* 🚮 Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteOpen}
        onClose={onDeleteClose}
        backdrop="blur"
        className="rounded-[40px] m-4">
        <ModalContent>
          <ModalBody className="p-8 text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-rose-50 dark:bg-rose-500/10 rounded-full flex items-center justify-center text-rose-600">
              <ShieldAlert size={32} />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-black italic uppercase">
                Confirm Deletion
              </h3>
              <p className="text-[10px] font-bold text-default-400 uppercase tracking-widest leading-relaxed">
                This will permanently remove the manifest ID: #
                {appointmentToDelete?.slice(-6).toUpperCase()}
              </p>
            </div>
          </ModalBody>
          <ModalFooter className="p-8 pt-0 justify-center gap-3">
            <Button
              variant="flat"
              onPress={onDeleteClose}
              className="font-black uppercase italic text-xs rounded-2xl px-6">
              Cancel
            </Button>
            <Button
              color="danger"
              isLoading={deleteApt.isPending}
              onPress={handleDeleteConfirm}
              className="font-black uppercase italic text-xs rounded-2xl px-6 shadow-lg shadow-rose-600/20">
              Delete Manifest
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* 📞 Fleet Ref Modal */}
      <Modal
        isOpen={isRefOpen}
        onClose={onRefClose}
        size="lg"
        backdrop="blur"
        className="rounded-[40px] border border-divider m-4">
        <ModalContent>
          <ModalHeader className="p-8 pb-4 font-black uppercase italic tracking-tighter">
            Assign{" "}
            <span className="text-rose-600 ml-2">Manifest Reference</span>
          </ModalHeader>
          <ModalBody className="p-8 pt-0 space-y-4">
            <Input
              label="Direct Phone"
              value={refForm.phone}
              onValueChange={(v: any) =>
                setRefForm((p) => ({ ...p, phone: v }))
              }
              variant="bordered"
              radius="md"
              classNames={{ label: "font-black italic uppercase text-[10px]" }}
            />
            <Input
              label="Work Email"
              value={refForm.email}
              onValueChange={(v: any) =>
                setRefForm((p) => ({ ...p, email: v }))
              }
              variant="bordered"
              radius="md"
              classNames={{ label: "font-black italic uppercase text-[10px]" }}
            />
            <Textarea
              label="Logistics Note"
              value={refForm.note}
              onValueChange={(v: any) => setRefForm((p) => ({ ...p, note: v }))}
              variant="bordered"
              radius="md"
              classNames={{ label: "font-black italic uppercase text-[10px]" }}
            />
          </ModalBody>
          <ModalFooter className="p-8 pt-0">
            <Button
              color="primary"
              isLoading={updateManifest.isPending}
              onPress={handleRefUpdate}
              className="font-black uppercase italic text-xs rounded-2xl px-10 text-white shadow-lg shadow-blue-600/20 w-full md:w-auto">
              Confirm & Sync Manifest
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
