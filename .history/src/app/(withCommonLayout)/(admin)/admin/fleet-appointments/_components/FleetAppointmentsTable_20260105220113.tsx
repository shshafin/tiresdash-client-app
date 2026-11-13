"use client";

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
import { Tooltip } from "@heroui/tooltip";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/modal";
import { Card, CardBody } from "@heroui/card";
import { Divider } from "@heroui/divider";
import {
  Search,
  Eye,
  Edit3,
  Trash2,
  Calendar,
  MapPin,
  ChevronDown,
  Phone,
  Mail,
  ShieldAlert,
} from "lucide-react";
import {
  useGetAllFleetAppointments,
  useUpdateAppointmentStatus,
  useUpdateFleetManifest,
  useDeleteFleetAppointment,
} from "@/src/hooks/fleetAppointments.hook";
import FleetAppointmentDetail from "./FleetAppointmentDetail";

const statusColorMap: any = {
  Pending: "warning",
  Confirmed: "primary",
  "In Progress": "secondary",
  Completed: "success",
  Cancelled: "danger",
};

export default function FleetAppointmentsTable() {
  const { data: apts, isLoading, refetch } = useGetAllFleetAppointments();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedApt, setSelectedApt] = useState<any>(null);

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

  const updateStatus = useUpdateAppointmentStatus();
  const deleteApt = useDeleteFleetAppointment();
  const updateManifest = useUpdateFleetManifest();

  // 🛠️ কন্টাক্ট আপডেট লজিক
  const handleRefUpdate = () => {
    updateManifest.mutate(
      {
        id: selectedApt._id,
        payload: { fleetRef: refForm }, // সরাসরি অবজেক্ট পাঠানো হচ্ছে
      },
      { onSuccess: () => onRefClose() }
    );
  };

  const filteredItems = useMemo(() => {
    let filtered = [...(apts?.data || [])];
    if (search) {
      filtered = filtered.filter(
        (a) =>
          a.vehicles?.some((v: any) =>
            v.licensePlate.toLowerCase().includes(search.toLowerCase())
          ) || a.address.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (statusFilter !== "all")
      filtered = filtered.filter((a) => a.status === statusFilter);
    return filtered;
  }, [apts, search, statusFilter]);

  const items = filteredItems.slice((page - 1) * 10, page * 10);

  const renderCell = useCallback((apt: any, key: React.Key) => {
    switch (key) {
      case "vehicle":
        return (
          <User
            avatarProps={{ radius: "lg", className: "bg-rose-50" }}
            name={
              <span className="font-black italic uppercase text-xs">
                {apt.vehicles?.[0]?.make} {apt.vehicles?.[0]?.model}
              </span>
            }
            description={
              <span className="text-[10px] text-rose-600 font-bold">
                {apt.vehicles?.[0]?.licensePlate}{" "}
                {apt.vehicles?.length > 1 && `+${apt.vehicles.length - 1}`}
              </span>
            }
          />
        );
      case "logistics":
        return (
          <div className="text-[10px] font-bold uppercase italic">
            <div className="flex items-center gap-1">
              <Calendar
                size={10}
                className="text-rose-600"
              />{" "}
              {apt.date}
            </div>
            <div className="text-default-400 mt-1 truncate w-32 font-medium">
              @ {apt.address}
            </div>
          </div>
        );
      case "status":
        return (
          <Dropdown>
            <DropdownTrigger>
              <Chip
                className="cursor-pointer font-black italic text-[9px]"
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
            <p className="text-[10px] font-black italic uppercase leading-none">
              {apt.fleetRef.email.split("@")[0]}
            </p>
            <p className="text-[9px] text-default-400 mt-1 font-bold">
              {apt.fleetRef.phone}
            </p>
          </div>
        ) : (
          <Button
            size="sm"
            variant="light"
            className="text-[9px] font-black uppercase italic"
            onPress={() => {
              setSelectedApt(apt);
              setRefForm({ phone: "", email: "", note: "" });
              onRefOpen();
            }}>
            + Assign
          </Button>
        );
      case "actions":
        return (
          <div className="flex gap-1">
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
            <Button
              isIconOnly
              size="sm"
              variant="light"
              onPress={() => {
                setSelectedApt(apt);
                onDetailsOpen();
              }}>
              <Trash2
                size={16}
                className="text-danger"
              />
            </Button>
          </div>
        );
      default:
        return null;
    }
  }, []);

  if (isLoading)
    return (
      <div className="flex justify-center py-40">
        <Spinner color="danger" />
      </div>
    );

  return (
    <div className="p-4 space-y-6 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 bg-white dark:bg-[#0f1115] p-6 rounded-[32px] border border-gray-100 shadow-sm">
        <h1 className="text-2xl font-black italic uppercase tracking-tighter leading-none">
          Fleet <span className="text-rose-600">Deployments</span>
        </h1>
        <div className="flex gap-3 w-full md:w-auto">
          <Input
            placeholder="Search Plate..."
            value={search}
            onValueChange={setSearch}
            variant="flat"
            radius="lg"
            className="w-full md:w-64"
            startContent={<Search size={16} />}
          />
          <Dropdown>
            <DropdownTrigger>
              <Button
                variant="flat"
                radius="lg"
                endContent={<ChevronDown size={16} />}
                className="font-bold uppercase italic text-xs">
                Filter
              </Button>
            </DropdownTrigger>
            <DropdownMenu onAction={(k: any) => setStatusFilter(k as string)}>
              <DropdownItem key="all">All</DropdownItem>
              <DropdownItem key="Pending">Pending</DropdownItem>
              <DropdownItem key="Confirmed">Confirmed</DropdownItem>
              <DropdownItem key="Completed">Completed</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>

      <Table
        classNames={{
          wrapper:
            "bg-white dark:bg-[#0f1115] rounded-[40px] border border-gray-100 shadow-sm overflow-hidden p-0",
          th: "bg-gray-50/50 py-5 px-6 font-black italic uppercase text-[10px]",
          td: "py-4 px-6 border-b border-divider/50 last:border-none",
        }}>
        <TableHeader
          columns={[
            { name: "VEHICLE", uid: "vehicle" },
            { name: "LOGISTICS", uid: "logistics" },
            { name: "STATUS", uid: "status" },
            { name: "CONTACT", uid: "contact" },
            { name: "ACTIONS", uid: "actions" },
          ]}>
          {(col: any) => <TableColumn key={col.uid}>{col.name}</TableColumn>}
        </TableHeader>
        <TableBody
          items={items}
          emptyContent="No records.">
          {(item: any) => (
            <TableRow key={item._id}>
              {(key: any) => <TableCell>{renderCell(item, key)}</TableCell>}
            </TableRow>
          )}
        </TableBody>
      </Table>

      <FleetAppointmentDetail
        isOpen={isDetailsOpen}
        onClose={onDetailsClose}
        appointment={selectedApt}
      />

      {/* 📞 Fleet Ref Modal */}
      <Modal
        isOpen={isRefOpen}
        onClose={onRefClose}
        size="lg"
        className="rounded-[40px]">
        <ModalContent>
          <ModalHeader className="p-8 pb-4 font-black uppercase italic">
            Manifest <span className="text-rose-600 ml-2">Contact</span>
          </ModalHeader>
          <ModalBody className="p-8 pt-0 space-y-4">
            <Input
              label="Phone"
              value={refForm.phone}
              onValueChange={(v: any) =>
                setRefForm((p) => ({ ...p, phone: v }))
              }
              variant="bordered"
              radius="xl"
            />
            <Input
              label="Email"
              value={refForm.email}
              onValueChange={(v: any) =>
                setRefForm((p) => ({ ...p, email: v }))
              }
              variant="bordered"
              radius="xl"
            />
            <Textarea
              label="Logistics Note"
              value={refForm.note}
              onValueChange={(v: any) => setRefForm((p) => ({ ...p, note: v }))}
              variant="bordered"
              radius="xl"
            />
          </ModalBody>
          <ModalFooter className="p-8 pt-0">
            <Button
              color="primary"
              isLoading={updateManifest.isPending}
              onPress={handleRefUpdate}
              className="font-black uppercase italic text-xs rounded-2xl px-10 text-white shadow-lg shadow-blue-600/20">
              Update Manifest
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
