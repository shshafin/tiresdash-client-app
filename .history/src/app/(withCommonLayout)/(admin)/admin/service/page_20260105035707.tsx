"use client";

import FXInput from "@/src/components/form/FXInput";
import {
  useCreateService,
  useDeleteService,
  useGetServices,
  useUpdateService,
} from "@/src/hooks/service.hook";
import { IService } from "@/src/types";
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
import { useQueryClient } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import {
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
} from "react-hook-form";
import { toast } from "sonner";
import {
  DataEmpty,
  DataError,
  DataLoading,
} from "../_components/DataFetchingStates";
import ServicesTable from "./_component/ServicesTable";
import {
  Plus,
  Settings2,
  Trash2,
  Edit3,
  ChevronLeft,
  ChevronRight,
  Zap,
} from "lucide-react";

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

  const { data: services, isLoading, isError } = useGetServices({}) as any;

  // 🏎️ Mutations
  const { mutate: handleCreateService, isPending: createServicePending } =
    useCreateService({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_SERVICES"] });
        toast.success("New engine service added!");
        methods.reset();
        onClose();
      },
    });

  const { mutate: handleUpdateService, isPending: updateServicePending } =
    useUpdateService({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_SERVICES"] });
        toast.success("Service specs updated!");
        setSelectedService(null);
        onEditClose();
      },
      id: selectedService?._id,
    });

  const { mutate: handleDeleteService, isPending: deleteServicePending } =
    useDeleteService({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_SERVICES"] });
        toast.error("Service removed from catalog");
        onDeleteClose();
      },
      id: selectedService?._id,
    });

  // 📊 Client-side Pagination Logic (Optimized with useMemo)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const paginated = useMemo(() => {
    if (!services?.data) return { data: [], totalPages: 1 };
    const total = services.data.length;
    const totalPages = Math.ceil(total / pageSize) || 1;
    const start = (currentPage - 1) * pageSize;
    return {
      data: services.data.slice(start, start + pageSize),
      totalPages,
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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-orange-600 mb-1">
            <Settings2 size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">
              Operations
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
          Add New Service
        </Button>
      </div>

      {/* 🛡️ Content States */}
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

          {/* 🕹️ Performance Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 font-sans italic font-bold text-[11px] uppercase tracking-widest text-gray-400">
            <p>
              Showing {paginated.data.length} of {services.data.length} Services
            </p>

            <div className="flex items-center gap-2">
              <Button
                isIconOnly
                variant="flat"
                disabled={currentPage === 1}
                onPress={() => setCurrentPage((prev) => prev - 1)}
                className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <ChevronLeft size={18} />
              </Button>

              <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-900 p-1 rounded-xl border border-gray-200 dark:border-gray-800">
                {Array.from({ length: paginated.totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`h-8 w-8 rounded-lg transition-all ${currentPage === i + 1 ? "bg-orange-600 text-white shadow-lg shadow-orange-600/30" : "hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500"}`}>
                    {i + 1}
                  </button>
                ))}
              </div>

              <Button
                isIconOnly
                variant="flat"
                disabled={currentPage === paginated.totalPages}
                onPress={() => setCurrentPage((prev) => prev + 1)}
                className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 📝 Modals are wrapped in a generic styled function for reusability */}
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
        onConfirm={handleDeleteService}
        pending={deleteServicePending}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 🛠️ MODAL COMPONENTS (RE-STYLED)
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
      header: "border-b border-gray-800",
    }}>
    <ModalContent>
      <ModalHeader className="text-xl font-black uppercase italic tracking-tighter italic text-orange-600">
        <div className="flex items-center gap-2">
          <Plus size={22} /> Create Service
        </div>
      </ModalHeader>
      <ModalBody className="py-6">
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="space-y-5">
            <FXInput
              label="Internal Service Name"
              name="serviceName"
              required
              placeholder="e.g. Tire Rotation"
            />
            <FXInput
              label="Display Title"
              name="serviceTitle"
              required
              placeholder="e.g. Premium Tire Maintenance"
            />
            <FXInput
              label="Price (USD)"
              name="servicePrice"
              type="number"
              required
              placeholder="0.00"
            />
            <Button
              type="submit"
              disabled={pending}
              className="w-full bg-orange-600 text-white font-black uppercase italic rounded-2xl h-14 shadow-lg shadow-orange-600/20">
              {pending ? "Acquiring..." : "Ignite Service"}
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
}: any) => (
  <Modal
    isOpen={isOpen}
    onOpenChange={onOpenChange}
    backdrop="blur"
    classNames={{
      base: "dark:bg-[#0f1115] border border-gray-800 rounded-[32px] p-4",
    }}>
    <ModalContent>
      <ModalHeader className="text-xl font-black uppercase italic tracking-tighter text-blue-500">
        <div className="flex items-center gap-2">
          <Edit3 size={22} /> Tune Service
        </div>
      </ModalHeader>
      <ModalBody className="py-6">
        <FormProvider {...methods}>
          <form
            onSubmit={methods.handleSubmit(onSubmit)}
            className="space-y-5">
            <FXInput
              label="Service Name"
              name="serviceName"
              required
              defaultValue={selected?.serviceName}
            />
            <FXInput
              label="Service Title"
              name="serviceTitle"
              required
              defaultValue={selected?.serviceTitle}
            />
            <FXInput
              label="Price ($)"
              name="servicePrice"
              type="number"
              required
              defaultValue={selected?.servicePrice}
            />
            <Button
              type="submit"
              disabled={pending}
              className="w-full bg-blue-600 text-white font-black uppercase italic rounded-2xl h-14">
              {pending ? "Processing..." : "Apply Calibration"}
            </Button>
          </form>
        </FormProvider>
      </ModalBody>
    </ModalContent>
  </Modal>
);

const DeleteServiceModal = ({
  isOpen,
  onOpenChange,
  onConfirm,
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
          ⚠️ Warning: Removing this service will disconnect it from the catalog.
          This operation is permanent.
        </p>
      </ModalBody>
      <ModalFooter>
        <Button
          variant="flat"
          onPress={onOpenChange}
          className="rounded-xl font-bold italic uppercase text-[10px]">
          Abort
        </Button>
        <Button
          color="danger"
          onPress={onConfirm}
          disabled={pending}
          className="rounded-xl bg-red-600 font-black uppercase italic tracking-widest text-xs">
          {pending ? "Scrapping..." : "Confirm Removal"}
        </Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
);
