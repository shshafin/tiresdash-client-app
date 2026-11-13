"use client";

import { useEffect, useState, useMemo } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@heroui/button";
import { Divider } from "@heroui/divider";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import { Plus, Settings2, Edit3, Trash2, Zap } from "lucide-react";

import FXInput from "@/src/components/form/FXInput";
import {
  useCreateService,
  useDeleteService,
  useGetServices,
  useUpdateService,
} from "@/src/hooks/service.hook";
import { IService } from "@/src/types";
import {
  DataEmpty,
  DataError,
  DataLoading,
} from "../../_components/DataFetchingStates";
import ServicesTable from "./ServicesTable";

export default function AdminServicePage() {
  const queryClient = useQueryClient();
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const {
    isOpen: isEditOpen,
    onOpen: onEditOpen,
    onOpenChange: onEditOpenChange,
    onClose: onEditClose,
  } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onOpenChange: onDeleteOpenChange,
    onClose: onDeleteClose,
  } = useDisclosure();

  const methods = useForm();
  const [selectedService, setSelectedService] = useState<IService | null>(null);

  // 🏎️ Mutations with Cache Invalidation
  const { mutate: handleCreateService, isPending: createServicePending } =
    useCreateService({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_SERVICES"] });
        toast.success("Service added to garage!");
        methods.reset();
        onClose();
      },
    });

  const { mutate: handleUpdateService, isPending: updateServicePending } =
    useUpdateService({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_SERVICES"] });
        toast.success("Service specs updated!");
        methods.reset();
        setSelectedService(null);
        onEditClose();
      },
      id: selectedService?._id,
    });

  const { mutate: handleDeleteService, isPending: deleteServicePending } =
    useDeleteService({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_SERVICES"] });
        toast.success("Service removed successfully");
        setSelectedService(null);
        onDeleteClose();
      },
      id: selectedService?._id,
    });

  const { data: services, isLoading, isError } = useGetServices({}) as any;

  // 📊 Optimized Client-side Pagination
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 5;

  const paginated = useMemo(() => {
    if (!services?.data)
      return { data: [], meta: { page: 1, totalPages: 1, total: 0 } };
    const total = services.data.length;
    const totalPages = Math.ceil(total / pageSize) || 1;
    const start = (currentPage - 1) * pageSize;
    return {
      data: services.data.slice(start, start + pageSize),
      meta: { page: currentPage, total, totalPages },
    };
  }, [services, currentPage]);

  const onSubmit: SubmitHandler<FieldValues> = (data) => {
    handleCreateService({ ...data, servicePrice: Number(data.servicePrice) });
  };

  const onEditSubmit: SubmitHandler<FieldValues> = (data) => {
    handleUpdateService({ ...data, servicePrice: Number(data.servicePrice) });
  };

  return (
    <div className="space-y-8 pb-10">
      {/* 🏁 Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-orange-600 mb-1">
            <Settings2 size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic text-gray-400">
              Inventory
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Service <span className="text-orange-600">Catalog</span>
          </h1>
        </div>
        <Button
          onPress={onOpen}
          className="bg-orange-600 hover:bg-orange-700 text-white font-black uppercase italic tracking-widest rounded-2xl h-14 px-8 shadow-xl shadow-orange-600/20 transition-all active:scale-95"
          startContent={
            <Plus
              size={20}
              strokeWidth={3}
            />
          }>
          Add Service
        </Button>
      </div>

      {/* States */}
      {isLoading && <DataLoading />}
      {isError && <DataError />}
      {services?.data?.length === 0 && <DataEmpty />}

      {!isLoading && services?.data?.length > 0 && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden">
            <ServicesTable
              services={paginated}
              onEditOpen={onEditOpen}
              onDeleteOpen={onDeleteOpen}
              setSelectedService={setSelectedService}
            />
          </div>

          {/* Performance Pagination */}
          <div className="flex items-center justify-between px-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase italic tracking-widest">
              Showing {paginated.data.length} of {services.data.length} records
            </p>
            <div className="flex items-center gap-2">
              {Array.from({ length: paginated.meta.totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`h-8 w-8 rounded-xl font-bold text-xs transition-all ${currentPage === i + 1 ? "bg-orange-600 text-white shadow-lg" : "bg-gray-100 dark:bg-gray-800 text-gray-500 hover:bg-orange-600/10"}`}>
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <AddServiceModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        methods={methods}
        onSubmit={onSubmit}
        pending={createServicePending}
      />

      <EditServiceModal
        isOpen={isEditOpen}
        onOpenChange={onEditOpenChange}
        methods={methods}
        onSubmit={onEditSubmit}
        pending={updateServicePending}
        selected={selectedService}
      />

      <DeleteServiceModal
        isOpen={isDeleteOpen}
        onOpenChange={onDeleteOpenChange}
        onDelete={handleDeleteService}
        pending={deleteServicePending}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 🛠️ Sub-Components with Fixes
// ---------------------------------------------------------------------------

const AddServiceModal = ({
  isOpen,
  onOpenChange,
  methods,
  onSubmit,
  pending,
}: any) => (
  <Modal
    isOpen={isOpen}
    onOpenChange={onOpenChange}
    backdrop="blur"
    classNames={{
      base: "dark:bg-[#0f1115] border border-gray-800 rounded-[32px] p-4",
    }}>
    <ModalContent>
      <ModalHeader className="text-xl font-black uppercase italic tracking-tighter text-orange-600">
        Create New Service
      </ModalHeader>
      <ModalBody className="pb-8">
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="space-y-5">
            <FXInput
              label="Service Name"
              name="serviceName"
              required
            />
            <FXInput
              label="Display Title"
              name="serviceTitle"
              required
            />
            <FXInput
              label="Price ($)"
              name="servicePrice"
              type="number"
              required
            />
            <Button
              type="submit"
              disabled={pending}
              className="w-full bg-orange-600 text-white font-black uppercase italic rounded-2xl h-14">
              {pending ? "Transmitting..." : "Ignite Service"}
            </Button>
          </form>
        </FormProvider>
      </ModalBody>
    </ModalContent>
  </Modal>
);

const EditServiceModal = ({
  isOpen,
  onOpenChange,
  methods,
  onSubmit,
  pending,
  selected,
}: any) => {
  // 🚀 UI FIX: Sync form with selected service whenever it changes
  useEffect(() => {
    if (selected && isOpen) {
      methods.reset({
        serviceName: selected.serviceName,
        serviceTitle: selected.serviceTitle,
        servicePrice: selected.servicePrice,
      });
    }
  }, [selected, isOpen, methods]);

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      backdrop="blur"
      classNames={{
        base: "dark:bg-[#0f1115] border border-gray-800 rounded-[32px] p-4",
      }}>
      <ModalContent>
        <ModalHeader className="text-xl font-black uppercase italic tracking-tighter text-blue-500 flex items-center gap-2">
          <Edit3 size={20} /> Tune Service
        </ModalHeader>
        <ModalBody className="pb-8">
          <FormProvider {...methods}>
            <form
              onSubmit={methods.handleSubmit(onSubmit)}
              className="space-y-5">
              <FXInput
                label="Service Name"
                name="serviceName"
                required
              />
              <FXInput
                label="Service Title"
                name="serviceTitle"
                required
              />
              <FXInput
                label="Price ($)"
                name="servicePrice"
                type="number"
                required
              />
              <Button
                type="submit"
                disabled={pending}
                className="w-full bg-blue-600 text-white font-black uppercase italic rounded-2xl h-14">
                {pending ? "Calibrating..." : "Apply Changes"}
              </Button>
            </form>
          </FormProvider>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

const DeleteServiceModal = ({
  isOpen,
  onOpenChange,
  onDelete,
  pending,
}: any) => (
  <Modal
    isOpen={isOpen}
    onOpenChange={onOpenChange}
    backdrop="blur"
    classNames={{
      base: "dark:bg-[#0f1115] border border-red-900/20 rounded-[32px] p-4",
    }}>
    <ModalContent>
      <ModalHeader className="text-xl font-black uppercase italic tracking-tighter text-red-600">
        Scrap Service?
      </ModalHeader>
      <ModalBody>
        <p className="text-sm font-bold text-gray-400 italic">
          ⚠️ This action is permanent and will remove the service from all
          catalogs.
        </p>
      </ModalBody>
      <ModalFooter>
        <Button
          variant="flat"
          onPress={() => onOpenChange()}
          className="rounded-xl font-bold uppercase text-[10px]">
          Cancel
        </Button>
        <Button
          color="danger"
          onPress={onDelete}
          disabled={pending}
          className="rounded-xl font-black uppercase italic text-xs px-6">
          {pending ? "Scrapping..." : "Confirm Delete"}
        </Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
);
