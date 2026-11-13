"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import {
  DataEmpty,
  DataError,
  DataLoading,
} from "../_components/DataFetchingStates";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import {
  useDeleteWheel,
  useGetWheels,
  useImportCSVWheels,
} from "@/src/hooks/wheel.hook";
import WheelsTable from "./_components/WheelTable";
import { IWheel } from "@/src/types";
import { Button } from "@heroui/button";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  Upload,
  Plus,
  Trash2,
  Info,
  ShieldAlert,
  Disc,
} from "lucide-react";
import Link from "next/link";
import { Progress } from "@heroui/progress";
import { motion, AnimatePresence } from "framer-motion";

const Page = () => {
  const queryClient = useQueryClient();
  const [selectedWheel, setSelectedWheel] = useState<IWheel | null>(null);

  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onOpenChange: onDeleteOpenChange,
    onClose: onDeleteClose,
  } = useDisclosure();

  // 🏎️ Mutations
  const { mutate: handleDeleteWheel, isPending: deleteWheelPending } =
    useDeleteWheel({
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: ["GET_WHEELS"] });
        toast.error("Wheel unit scrapped successfully.");
        setSelectedWheel(null);
        onDeleteClose();
      },
      id: selectedWheel?._id,
    });

  const { data: Wheels, isLoading, isError } = useGetWheels({});

  // 📊 --- Frontend Pagination Logic ---
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  const paginatedData = useMemo(() => {
    if (!Wheels?.data)
      return { currentItems: [], totalPages: 1, totalItems: 0 };
    const totalItems = Wheels.data.length;
    const totalPages = Math.ceil(totalItems / pageSize) || 1;
    const startIndex = (currentPage - 1) * pageSize;
    return {
      currentItems: Wheels.data.slice(startIndex, startIndex + pageSize),
      totalPages,
      totalItems,
    };
  }, [Wheels, currentPage, pageSize]);

  useEffect(() => {
    if (
      currentPage > paginatedData.totalPages &&
      paginatedData.totalPages > 0
    ) {
      setCurrentPage(paginatedData.totalPages);
    }
  }, [paginatedData.totalPages, currentPage]);

  return (
    <div className="space-y-8 pb-10">
      {/* 🏁 Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-8 px-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-600 mb-1">
            <Disc
              size={18}
              className="animate-spin-slow"
            />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic text-gray-400">
              Alloy & Rim Stock
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Wheel <span className="text-indigo-600">Forge</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onPress={onOpen}
            className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-bold uppercase italic rounded-2xl h-12 px-6 border border-gray-200 dark:border-gray-700 active:scale-95 transition-all"
            startContent={<Upload size={18} />}>
            Import CSV
          </Button>
          <Link href="/admin/wheel/create">
            <Button
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-black uppercase italic tracking-widest rounded-2xl h-12 px-8 shadow-xl shadow-indigo-600/20 active:scale-95 transition-all"
              startContent={
                <Plus
                  size={20}
                  strokeWidth={3}
                />
              }>
              Add Wheel
            </Button>
          </Link>
        </div>
      </div>

      {isLoading && <DataLoading />}
      {isError && <DataError />}
      {Wheels?.data?.length === 0 && <DataEmpty />}

      {!isLoading && Wheels?.data?.length > 0 && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden transition-all hover:shadow-indigo-500/5">
            <WheelsTable
              wheels={{ data: paginatedData.currentItems }}
              onDeleteOpen={onDeleteOpen}
              onEditOpen={() => {}}
              setSelectedWheel={setSelectedWheel}
            />
          </div>

          {/* 🕹️ Performance Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 font-sans italic font-bold text-[11px] uppercase tracking-widest text-gray-400">
            <div className="flex items-center gap-4">
              <p>
                Displaying {paginatedData.currentItems.length} of{" "}
                {paginatedData.totalItems} Wheel Units
              </p>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-transparent border-b border-gray-300 dark:border-gray-700 focus:outline-none text-indigo-600 cursor-pointer">
                {[10, 20, 50].map((v) => (
                  <option
                    key={v}
                    value={v}>
                    {v} Per Page
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                isIconOnly
                variant="flat"
                disabled={currentPage === 1}
                onPress={() => setCurrentPage((prev) => prev - 1)}
                className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <ChevronLeft size={18} />
              </Button>
              <div className="h-10 px-4 flex items-center bg-gray-100 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
                <span className="text-indigo-600 tracking-tighter">
                  {currentPage} / {paginatedData.totalPages}
                </span>
              </div>
              <Button
                isIconOnly
                variant="flat"
                disabled={currentPage === paginatedData.totalPages}
                onPress={() => setCurrentPage((prev) => prev + 1)}
                className="rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      <DeleteWheelModal
        isOpen={isDeleteOpen}
        onOpenChange={onDeleteOpenChange}
        onDelete={handleDeleteWheel}
        pending={deleteWheelPending}
      />

      {/* Import Modal */}
      <ImportCSVWheelsModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      />
    </div>
  );
};

export default Page;

// ---------------------------------------------------------------------------
// 🛠️ Modals (Re-styled)
// ---------------------------------------------------------------------------

const DeleteWheelModal = ({ isOpen, onOpenChange, onDelete, pending }: any) => (
  <Modal
    isOpen={isOpen}
    onOpenChange={onOpenChange}
    backdrop="blur"
    classNames={{
      base: "dark:bg-[#0f1115] border border-red-900/20 rounded-[32px] p-4",
    }}>
    <ModalContent>
      <ModalHeader className="flex items-center gap-3 text-xl font-black uppercase italic tracking-tighter text-red-600">
        <ShieldAlert size={24} /> Scrap Alloy?
      </ModalHeader>
      <ModalBody>
        <p className="text-sm font-bold text-gray-400 italic">
          ⚠️ Warning: Deleting this wheel set will remove it from all sales
          channels. This action is irreversible.
        </p>
      </ModalBody>
      <ModalFooter>
        <Button
          variant="flat"
          onPress={onOpenChange}
          className="rounded-xl font-bold uppercase text-[10px]">
          Abort
        </Button>
        <Button
          color="danger"
          onPress={onDelete}
          disabled={pending}
          className="rounded-xl bg-red-600 font-black uppercase italic tracking-widest text-xs px-6 shadow-lg shadow-red-600/20">
          {pending ? "Removing..." : "Confirm Delete"}
        </Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
);

const ImportCSVWheelsModal = ({ isOpen, onOpenChange }: any) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const queryClient = useQueryClient();

  const { mutate: importCSV, isPending: isImporting } = useImportCSVWheels({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GET_WHEELS"] });
      toast.success(`Inventory updated successfully!`);
      setSelectedFile(null);
      setUploadProgress(0);
      onOpenChange();
    },
    onError: (err: any) => {
      toast.error(err?.message || "Import failed");
      setUploadProgress(0);
    },
    onUploadProgress: (p: number) => setUploadProgress(p),
  });

  const handleFileSelect = (file: File) => {
    if (!file.name.toLowerCase().endsWith(".csv"))
      return toast.error("CSV Only!");
    setSelectedFile(file);
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="2xl"
      backdrop="blur"
      classNames={{
        base: "dark:bg-[#0f1115] border border-gray-800 rounded-[32px] p-2",
      }}>
      <ModalContent>
        <ModalHeader className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600/10 rounded-2xl text-indigo-600">
            <FileSpreadsheet size={24} />
          </div>
          <div>
            <h2 className="text-xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white">
              Bulk <span className="text-indigo-600">Import</span>
            </h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
              Automated Wheel Stock Deployment
            </p>
          </div>
        </ModalHeader>
        <ModalBody className="py-6 space-y-6">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              if (e.dataTransfer.files[0])
                handleFileSelect(e.dataTransfer.files[0]);
            }}
            className={`border-2 border-dashed rounded-[24px] p-10 text-center transition-all ${dragActive ? "border-indigo-600 bg-indigo-600/5" : "border-gray-200 dark:border-gray-800"}`}>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={(e) =>
                e.target.files?.[0] && handleFileSelect(e.target.files[0])
              }
              className="hidden"
            />

            <AnimatePresence mode="wait">
              {selectedFile ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="space-y-4">
                  <CheckCircle
                    size={40}
                    className="mx-auto text-emerald-500"
                  />
                  <p className="text-sm font-black uppercase italic text-gray-700 dark:text-white">
                    {selectedFile.name}
                  </p>
                  <Button
                    variant="flat"
                    size="sm"
                    color="danger"
                    onPress={() => setSelectedFile(null)}
                    className="rounded-xl">
                    Change File
                  </Button>
                </motion.div>
              ) : (
                <div
                  className="space-y-4 cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}>
                  <Upload
                    size={40}
                    className="mx-auto text-gray-300 dark:text-gray-700"
                  />
                  <p className="text-sm font-bold text-gray-500 uppercase italic">
                    Drop CSV here or{" "}
                    <span className="text-indigo-600 underline">Browse</span>
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

          {isImporting && (
            <div className="space-y-2">
              <div className="flex justify-between text-[10px] font-black uppercase italic text-indigo-600">
                <span>Uploading to Forge...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress
                value={uploadProgress}
                color="secondary"
                size="sm"
                className="rounded-full"
              />
            </div>
          )}

          <div className="flex gap-4 pt-2">
            <Button
              variant="flat"
              onPress={onOpenChange}
              className="flex-1 h-14 rounded-2xl font-black uppercase italic">
              Abort
            </Button>
            <Button
              onPress={() => {
                if (!selectedFile) return toast.error("No file selected");
                const fd = new FormData();
                fd.append("csvfile", selectedFile);
                importCSV(fd);
              }}
              disabled={!selectedFile || isImporting}
              className="flex-1 h-14 bg-indigo-600 text-white font-black uppercase italic tracking-widest rounded-2xl shadow-xl shadow-indigo-600/30">
              {isImporting ? "Forging..." : "Launch Import"}
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};
s