"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import {
  DataEmpty,
  DataError,
  DataLoading,
} from "../_components/DataFetchingStates";
import { useDeleteOrder, useGetAllOrders } from "@/src/hooks/order.hook";
import OrderTable from "./_components/OrderTable";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@heroui/button";
import {
  ShoppingBag,
  Trash2,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  PackageCheck,
} from "lucide-react";

const Page = () => {
  const queryClient = useQueryClient();
  const {
    isOpen: isDeleteOpen,
    onOpen: onDeleteOpen,
    onOpenChange: onDeleteOpenChange,
    onClose: onDeleteClose,
  } = useDisclosure();

  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  // 🏎️ Mutations with Global Sync
  const { mutate: handleDeleteOrder, isPending: deleteOrderPending } =
    useDeleteOrder({
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: ["GET_ORDERS"] });
        toast.error("Order purged from records.");
        setSelectedOrder(null);
        onDeleteClose();
      },
      id: selectedOrder?._id,
    });

  const { data: orders, isLoading, isError } = useGetAllOrders({});

  // 📊 --- Frontend Pagination Logic ---
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8; // প্রতি পেজে ৮টি অর্ডার

  const paginatedData = useMemo(() => {
    if (!orders?.data)
      return { currentItems: [], totalPages: 1, totalItems: 0 };
    const totalItems = orders.data.length;
    const totalPages = Math.ceil(totalItems / pageSize) || 1;
    const startIndex = (currentPage - 1) * pageSize;
    return {
      currentItems: orders.data.slice(startIndex, startIndex + pageSize),
      totalPages,
      totalItems,
    };
  }, [orders, currentPage]);

  // ডিলিট করার পর পেজ ব্যালেন্সিং
  useEffect(() => {
    if (
      currentPage > paginatedData.totalPages &&
      paginatedData.totalPages > 0
    ) {
      setCurrentPage(paginatedData.totalPages);
    }
  }, [paginatedData.totalPages, currentPage]);

  return (
    <div className="space-y-8 pb-10 p-6">
      {/* 🏁 Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-rose-600 mb-1">
            <TrendingUp size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic text-gray-400">
              Operations & Revenue
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Order <span className="text-rose-600">Fulfillment</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium italic">
            Monitor transactions and deployment status.
          </p>
        </div>

        {/* Quick Stats Summary (Optional Visuals) */}
        {!isLoading && orders?.data && (
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm">
              <p className="text-[9px] font-bold text-gray-400 uppercase italic">
                Total Volume
              </p>
              <p className="text-xl font-black italic text-rose-600">
                {orders.data.length}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 🛡️ Content States */}
      {isLoading && <DataLoading />}
      {isError && <DataError />}
      {orders?.data?.length === 0 && <DataEmpty />}

      {!isLoading && orders?.data?.length > 0 && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden transition-all hover:shadow-rose-500/5">
            <OrderTable
              orders={{ data: paginatedData.currentItems }}
              setSelectedOrder={setSelectedOrder}
              onDeleteOpen={onDeleteOpen}
            />
          </div>

          {/* 🕹️ Performance Pagination Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 font-sans italic font-bold text-[11px] uppercase tracking-widest text-gray-400">
            <p>
              Scanning {paginatedData.currentItems.length} of{" "}
              {paginatedData.totalItems} Transactions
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
                {Array.from({ length: paginatedData.totalPages }).map(
                  (_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`h-8 w-8 rounded-lg transition-all ${
                        currentPage === i + 1
                          ? "bg-rose-600 text-white shadow-lg shadow-rose-600/30"
                          : "hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500"
                      }`}>
                      {i + 1}
                    </button>
                  )
                )}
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

      {/* Delete Confirmation Modal */}
      <DeleteOrderModal
        isOpen={isDeleteOpen}
        onOpenChange={onDeleteOpenChange}
        handleDeleteOrder={handleDeleteOrder}
        deleteOrderPending={deleteOrderPending}
        selectedOrder={selectedOrder}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// 🛠️ Internal Components
// ---------------------------------------------------------------------------

const DeleteOrderModal = ({
  isOpen,
  onOpenChange,
  handleDeleteOrder,
  deleteOrderPending,
  selectedOrder,
}: any) => {
  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      backdrop="blur"
      classNames={{
        base: "dark:bg-[#0f1115] border border-red-900/20 rounded-[32px] p-4",
      }}>
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex items-center gap-3 text-xl font-black uppercase italic tracking-tighter text-red-600">
              <ShieldAlert size={24} /> Void Transaction?
            </ModalHeader>
            <ModalBody>
              <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/10 mb-2">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
                  Target Order ID
                </p>
                <p className="text-sm font-black text-red-600">
                  #{selectedOrder?._id?.toUpperCase()}
                </p>
              </div>
              <p className="text-sm font-bold text-gray-400 italic leading-relaxed">
                ⚠️ Danger: This will permanently purge the order from the
                fulfillment database. This action is recorded and cannot be
                reversed.
              </p>
            </ModalBody>
            <ModalFooter className="mt-4">
              <Button
                variant="flat"
                onPress={onClose}
                className="rounded-xl font-bold uppercase text-[10px] tracking-widest">
                Abort
              </Button>
              <Button
                color="danger"
                onPress={() => handleDeleteOrder()}
                disabled={deleteOrderPending}
                className="rounded-xl bg-red-600 font-black uppercase italic tracking-widest text-xs px-6 shadow-lg shadow-red-600/20">
                {deleteOrderPending ? "Purging..." : "Confirm Purge"}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default Page;
