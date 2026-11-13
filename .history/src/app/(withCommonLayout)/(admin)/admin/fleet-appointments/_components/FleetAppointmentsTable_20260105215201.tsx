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
  Car,
  FileText,
} from "lucide-react";

// ✅ সঠিক হুকগুলো ইমপোর্ট করা হলো
import {
  useGetAllFleetAppointments,
  useUpdateAppointmentStatus,
  useUpdateFleetManifest,
  useDeleteFleetAppointment,
} from "@/src/hooks/fleetAppointments.hook";

const statusColorMap: any = {
  Pending: "warning",
  Confirmed: "primary",
  "In Progress": "secondary",
  Completed: "success",
  Cancelled: "danger",
};

const columns = [
  { name: "VEHICLE MANIFEST", uid: "vehicle" },
  { name: "LOGISTICS", uid: "logistics" },
  { name: "STATUS", uid: "status" },
  { name: "FLEET REF", uid: "contact" },
  { name: "ACTIONS", uid: "actions" },
];

export default function FleetAppointmentsTable() {
  // 🔍 ডাটা ফেচিং
  const { data: appointmentsResponse, isLoading } =
    useGetAllFleetAppointments();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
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
    isOpen: isFleetRefOpen,
    onOpen: onFleetRefOpen,
    onClose: onFleetRefClose,
  } = useDisclosure();

  const [fleetRefForm, setFleetRefForm] = useState({
    phone: "",
    email: "",
    note: "",
  });

  // 🚀 নতুন মিউটেশন হুকগুলো ইনিশিয়ালাইজ করা
  const updateStatus = useUpdateAppointmentStatus();
  const deleteApt = useDeleteFleetAppointment();
  const updateManifest = useUpdateFleetManifest();

  // --- লজিক: সার্চ এবং ফিল্টারিং ---
  const filteredItems = useMemo(() => {
    const allData = appointmentsResponse?.data || [];
    let filtered = [...allData];

    if (search) {
      filtered = filtered.filter(
        (apt) =>
          apt.vehicles?.some((v: any) =>
            `${v.make} ${v.model} ${v.licensePlate}`
              .toLowerCase()
              .includes(search.toLowerCase())
          ) || apt.address.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (statusFilter !== "all") {
      filtered = filtered.filter((apt) => apt.status === statusFilter);
    }
    return filtered;
  }, [appointmentsResponse, search, statusFilter]);

  const rowsPerPage = 10;
  const pages = Math.ceil(filteredItems.length / rowsPerPage);
  const items = filteredItems.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  // --- কন্টাক্ট আপডেট হ্যান্ডলার ---
  const handleUpdateContact = () => {
    if (selectedAppointment?._id) {
      updateManifest.mutate(
        {
          id: selectedAppointment._id,
          payload: { fleetRef: fleetRefForm },
        },
        {
          onSuccess: () => onFleetRefClose(),
        }
      );
    }
  };

  const renderCell = useCallback(
    (apt: any, columnKey: React.Key) => {
      switch (columnKey) {
        case "vehicle":
          const firstVehicle = apt.vehicles?.[0];
          const count = apt.vehicles?.length;
          return (
            <User
              avatarProps={{
                radius: "lg",
                icon: <Car size={20} />,
                className: "bg-rose-50 text-rose-600",
              }}
              description={
                <span className="text-[10px] font-bold text-rose-600 uppercase tracking-tighter">
                  {firstVehicle?.licensePlate}{" "}
                  {count > 1 ? `(+${count - 1} more)` : ""}
                </span>
              }
              name={
                <span className="font-black italic uppercase text-xs">
                  {firstVehicle?.year} {firstVehicle?.make}{" "}
                  {firstVehicle?.model}
                </span>
              }
            />
          );
        case "logistics":
          return (
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase italic text-default-700">
                <Calendar
                  size={12}
                  className="text-rose-600"
                />{" "}
                {apt.date} | {apt.time}
              </div>
              <div className="flex items-center gap-1 text-[9px] text-default-400 font-medium truncate max-w-[150px]">
                <MapPin size={10} /> {apt.address}
              </div>
            </div>
          );
        case "status":
          return (
            <Dropdown>
              <DropdownTrigger>
                <Chip
                  className="capitalize cursor-pointer font-black italic text-[9px] border-none"
                  color={statusColorMap[apt.status]}
                  size="sm"
                  variant="flat"
                  endContent={<ChevronDown size={12} />}>
                  {apt.status}
                </Chip>
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Change Status"
                onAction={(key) =>
                  updateStatus.mutate({ id: apt._id, status: key as string })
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
              <p className="text-[9px] text-default-400 font-bold mt-1">
                {apt.fleetRef.phone}
              </p>
            </div>
          ) : (
            <Button
              size="sm"
              variant="light"
              className="text-[9px] font-black uppercase italic text-default-300"
              onPress={() => {
                setSelectedAppointment(apt);
                onFleetRefOpen();
              }}>
              + Assign Ref
            </Button>
          );
        case "actions":
          return (
            <div className="flex items-center gap-1">
              <Tooltip content="Deep View">
                <Button
                  isIconOnly
                  size="sm"
                  variant="light"
                  onPress={() => {
                    setSelectedAppointment(apt);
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
                    setSelectedAppointment(apt);
                    setFleetRefForm({
                      phone: apt.fleetRef?.phone || "",
                      email: apt.fleetRef?.email || "",
                      note: apt.fleetRef?.note || "",
                    });
                    onFleetRefOpen();
                  }}>
                  <Edit3
                    size={16}
                    className="text-primary"
                  />
                </Button>
              </Tooltip>
              <Tooltip
                color="danger"
                content="Delete Manifest">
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
    [updateStatus, onDetailsOpen, onFleetRefOpen, onDeleteOpen]
  );

  if (isLoading)
    return (
      <div className="flex justify-center py-40">
        <Spinner
          color="danger"
          label="Syncing Manifests..."
        />
      </div>
    );

  return (
    <div className="p-4 space-y-6 animate-in fade-in duration-700">
      {/* 🏎️ Header Controls */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 bg-white dark:bg-[#0f1115] p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="space-y-1">
          <h1 className="text-2xl font-black italic uppercase tracking-tighter">
            Fleet <span className="text-rose-600">Deployments</span>
          </h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">
            Admin Manifest Control Center
          </p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <Input
            isClearable
            className="w-full md:w-64"
            placeholder="Search VIN, Plate, Make..."
            startContent={
              <Search
                size={16}
                className="text-default-300"
              />
            }
            value={search}
            onValueChange={setSearch}
            variant="flat"
            radius="lg"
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
            <DropdownMenu onAction={(key) => setStatusFilter(key as string)}>
              <DropdownItem key="all">All Units</DropdownItem>
              <DropdownItem key="Pending">Pending</DropdownItem>
              <DropdownItem key="Confirmed">Confirmed</DropdownItem>
              <DropdownItem key="In Progress">In Progress</DropdownItem>
              <DropdownItem key="Completed">Completed</DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </div>

      {/* 📊 Modern Table */}
      <Table
        aria-label="Fleet Appointments"
        radius="none"
        shadow="none"
        bottomContent={
          pages > 1 && (
            <div className="flex justify-center gap-2 p-4">
              <Button
                size="sm"
                variant="flat"
                isDisabled={page === 1}
                onPress={() => setPage((p) => p - 1)}
                className="font-bold italic uppercase text-[10px]">
                Prev
              </Button>
              <Button
                size="sm"
                variant="flat"
                isDisabled={page === pages}
                onPress={() => setPage((p) => p + 1)}
                className="font-bold italic uppercase text-[10px]">
                Next
              </Button>
            </div>
          )
        }
        classNames={{
          wrapper:
            "bg-white dark:bg-[#0f1115] rounded-[40px] border border-gray-100 dark:border-gray-800 p-0 overflow-hidden shadow-sm",
          th: "bg-gray-50/50 dark:bg-black/20 text-default-500 font-black italic uppercase text-[10px] py-5 px-6 border-b border-divider",
          td: "py-4 px-6 border-b border-divider/50 last:border-none",
        }}>
        <TableHeader columns={columns}>
          {(col) => (
            <TableColumn
              key={col.uid}
              align={col.uid === "actions" ? "center" : "start"}>
              {col.name}
            </TableColumn>
          )}
        </TableHeader>
        <TableBody
          items={items}
          emptyContent="No fleet deployments found.">
          {(item) => (
            <TableRow
              key={item._id}
              className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors cursor-default">
              {(columnKey) => (
                <TableCell>{renderCell(item, columnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>

      {/* 🔍 Details Modal */}
      <Modal
        isOpen={isDetailsOpen}
        onClose={onDetailsClose}
        size="3xl"
        backdrop="blur"
        scrollBehavior="inside"
        className="rounded-[40px]">
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1 p-8">
            <h2 className="text-2xl font-black italic uppercase tracking-tighter">
              Manifest <span className="text-rose-600">Deep-Dive</span>
            </h2>
            <Chip
              size="sm"
              color={statusColorMap[selectedAppointment?.status]}
              className="font-bold border-none">
              {selectedAppointment?.status}
            </Chip>
          </ModalHeader>
          <ModalBody className="p-8 pt-0 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card
                shadow="none"
                className="bg-gray-50 dark:bg-black/20 rounded-[32px] border border-divider">
                <CardBody className="p-6 space-y-4">
                  <h4 className="font-black italic uppercase text-xs text-rose-600 flex items-center gap-2">
                    <Car size={14} /> Vehicle List (
                    {selectedAppointment?.vehicles?.length})
                  </h4>
                  <div className="space-y-4">
                    {selectedAppointment?.vehicles?.map(
                      (v: any, idx: number) => (
                        <div
                          key={idx}
                          className="border-b border-divider pb-2 last:border-none">
                          <DetailRow
                            label={`Vehicle ${idx + 1}`}
                            value={`${v.year} ${v.make} ${v.model}`}
                          />
                          <div className="flex gap-4 mt-1">
                            <DetailRow
                              label="Plate"
                              value={v.licensePlate}
                            />
                            <DetailRow
                              label="VIN"
                              value={v.vin?.slice(-8)}
                            />
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </CardBody>
              </Card>
              <Card
                shadow="none"
                className="bg-gray-50 dark:bg-black/20 rounded-[32px] border border-divider">
                <CardBody className="p-6 space-y-4">
                  <h4 className="font-black italic uppercase text-xs text-rose-600 flex items-center gap-2">
                    <FileText size={14} /> Service Info
                  </h4>
                  <div className="space-y-3">
                    <DetailRow
                      label="Services"
                      value={selectedAppointment?.services
                        ?.map((s: any) => s.serviceName)
                        .join(", ")}
                    />
                    <DetailRow
                      label="PO Number"
                      value={selectedAppointment?.poNumber || "N/A"}
                    />
                    <DetailRow
                      label="Address"
                      value={selectedAppointment?.address}
                    />
                    <DetailRow
                      label="Client Notes"
                      value={selectedAppointment?.notes || "No notes"}
                      isItalic
                    />
                  </div>
                </CardBody>
              </Card>
            </div>
          </ModalBody>
          <ModalFooter className="p-8 pt-0">
            <Button
              variant="flat"
              color="danger"
              onPress={onDetailsClose}
              className="font-black uppercase italic text-xs rounded-2xl px-8">
              Close
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* 🚮 Delete Modal */}
      <Modal
        isOpen={isDeleteOpen}
        onClose={onDeleteClose}
        backdrop="blur"
        className="rounded-[40px]">
        <ModalContent>
          <ModalBody className="p-8 text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-rose-50 dark:bg-rose-500/10 rounded-full flex items-center justify-center text-rose-600">
              <ShieldAlert size={32} />
            </div>
            <h3 className="text-xl font-black italic uppercase">
              Delete Manifest?
            </h3>
          </ModalBody>
          <ModalFooter className="p-8 pt-0 justify-center gap-4">
            <Button
              variant="flat"
              onPress={onDeleteClose}
              className="font-black uppercase italic text-xs rounded-2xl px-8">
              Cancel
            </Button>
            <Button
              color="danger"
              isLoading={deleteApt.isPending}
              onPress={() => deleteApt.mutate(appointmentToDelete!)}
              className="font-black uppercase italic text-xs rounded-2xl px-8">
              Confirm
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* 📞 Fleet Ref Modal */}
      <Modal
        isOpen={isFleetRefOpen}
        onClose={onFleetRefClose}
        size="lg"
        className="rounded-[40px]">
        <ModalContent>
          <ModalHeader className="p-8">
            <h2 className="text-xl font-black italic uppercase">
              Assign <span className="text-rose-600">Fleet Ref</span>
            </h2>
          </ModalHeader>
          <ModalBody className="p-8 pt-0 space-y-6">
            <Input
              label="Phone"
              startContent={<Phone size={14} />}
              value={fleetRefForm.phone}
              onValueChange={(v) =>
                setFleetRefForm((p) => ({ ...p, phone: v }))
              }
              variant="bordered"
              radius="xl"
            />
            <Input
              label="Email"
              startContent={<Mail size={14} />}
              value={fleetRefForm.email}
              onValueChange={(v) =>
                setFleetRefForm((p) => ({ ...p, email: v }))
              }
              variant="bordered"
              radius="xl"
            />
            <Textarea
              label="Logistics Note"
              value={fleetRefForm.note}
              onValueChange={(v) => setFleetRefForm((p) => ({ ...p, note: v }))}
              variant="bordered"
              radius="xl"
            />
          </ModalBody>
          <ModalFooter className="p-8 pt-0">
            <Button
              variant="flat"
              onPress={onFleetRefClose}
              className="font-black uppercase italic text-xs rounded-2xl px-8">
              Cancel
            </Button>
            <Button
              color="primary"
              isLoading={updateManifest.isPending}
              onPress={handleUpdateContact}
              className="font-black uppercase italic text-xs rounded-2xl px-8 text-white">
              Update
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
