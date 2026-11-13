"use client";

import { useEffect, useState, useMemo } from "react";
import { FieldValues, SubmitHandler, useForm } from "react-hook-form";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@heroui/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  useDisclosure,
} from "@heroui/modal";
import {
  Plus,
  ShieldCheck,
  UserMinus,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  useCreateUser,
  useDeleteUser,
  useGetUsers,
  useUpdateUser,
} from "@/src/hooks/user.hook";
import {
  DataEmpty,
  DataError,
  DataLoading,
} from "../../_components/DataFetchingStates";
import UsersTable from "./UsersTable";
import AddUserModal from "./add-user-modal";
import EditUserModal from "./edit-user-modal";

export default function AdminUserManagement() {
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

  const [selectedUser, setSelectedUser] = useState<any>(null);
  const methods = useForm();
  const { reset } = methods;

  const { data: users, isLoading, isError } = useGetUsers();

  // 📊 --- Frontend Pagination Logic ---
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 7; // প্রতি পেজে ৭ জন ইউজার

  const paginatedData = useMemo(() => {
    if (!users?.data) return { currentItems: [], totalPages: 1, totalItems: 0 };

    const totalItems = users.data.length;
    const totalPages = Math.ceil(totalItems / pageSize) || 1;
    const startIndex = (currentPage - 1) * pageSize;
    const currentItems = users.data.slice(startIndex, startIndex + pageSize);

    return { currentItems, totalPages, totalItems };
  }, [users, currentPage]);

  // ডিলিট করার পর যদি পেজ খালি হয়ে যায় তবে অটোমেটিক আগের পেজে নিয়ে যাবে
  useEffect(() => {
    if (
      currentPage > paginatedData.totalPages &&
      paginatedData.totalPages > 0
    ) {
      setCurrentPage(paginatedData.totalPages);
    }
  }, [paginatedData.totalPages, currentPage]);

  // 🏎️ --- Mutations with Forced Cache Sync ---
  const { mutate: handleCreateUser, isPending: createUserPending } =
    useCreateUser({
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: ["GET_USERS"] });
        toast.success("New operative recruited!");
        reset();
        onClose();
      },
      onError: (error: any) => {
        toast.error("Deployment failed: " + error.message);
      },
    });

  const { mutate: handleUpdateUser, isPending: updateUserPending } =
    useUpdateUser({
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: ["GET_USERS"] });
        toast.success("User profile recalibrated!");
        reset();
        setSelectedUser(null);
        onEditClose();
      },
      id: selectedUser?._id,
    });

  const { mutate: handleDeleteUser, isPending: deleteUserPending } =
    useDeleteUser({
      onSuccess: async () => {
        await queryClient.invalidateQueries({ queryKey: ["GET_USERS"] });
        toast.error("User access revoked.");
        setSelectedUser(null);
        onDeleteClose();
      },
      id: selectedUser?._id,
    });

  const onSubmit: SubmitHandler<FieldValues> = async (data) => {
    handleCreateUser(data as any);
  };

  const onEditSubmit: SubmitHandler<FieldValues> = async (data) => {
    handleUpdateUser(data as any);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* 🏁 Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-600 mb-1">
            <ShieldCheck size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic text-gray-400">
              Security & Access
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            User <span className="text-blue-600">Personnel</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium italic">
            Manage system access and driver profiles.
          </p>
        </div>

        <Button
          onPress={onOpen}
          className="bg-blue-600 hover:bg-blue-700 text-white font-black uppercase italic tracking-widest rounded-2xl h-14 px-8 shadow-xl shadow-blue-600/20 transition-all active:scale-95"
          startContent={
            <Plus
              size={20}
              strokeWidth={3}
            />
          }>
          Recruit User
        </Button>
      </div>

      {/* 🛡️ Content States */}
      {isLoading && <DataLoading />}
      {isError && <DataError />}
      {users?.data?.length === 0 && <DataEmpty />}

      {!isLoading && users?.data?.length > 0 && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden transition-all hover:shadow-blue-500/5">
            {/* 🚀 এখানে paginatedData.currentItems পাস করা হয়েছে */}
            <UsersTable
              users={{ data: paginatedData.currentItems }}
              onEditOpen={onEditOpen}
              onDeleteOpen={onDeleteOpen}
              setSelectedUser={setSelectedUser}
            />
          </div>

          {/* 🕹️ Performance Pagination Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 font-sans italic font-bold text-[11px] uppercase tracking-widest text-gray-400">
            <p>
              Displaying {paginatedData.currentItems.length} of{" "}
              {paginatedData.totalItems} Operatives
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
                          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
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

      {/* Modals */}
      <AddUserModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        methods={methods}
        onSubmit={onSubmit}
        createUserPending={createUserPending}
      />

      <EditUserModal
        isOpen={isEditOpen}
        onOpenChange={onEditOpenChange}
        methods={methods}
        onSubmit={onEditSubmit}
        updateUserPending={updateUserPending}
        selected={selectedUser}
      />

      <DeleteUserModal
        isOpen={isDeleteOpen}
        onOpenChange={onDeleteOpenChange}
        onDelete={handleDeleteUser}
        pending={deleteUserPending}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// 🛠️ Delete Modal (Internal Styled)
// ---------------------------------------------------------------------------

const DeleteUserModal = ({ isOpen, onOpenChange, onDelete, pending }: any) => (
  <Modal
    isOpen={isOpen}
    onOpenChange={onOpenChange}
    backdrop="blur"
    classNames={{
      base: "dark:bg-[#0f1115] border border-red-900/20 rounded-[32px] p-4",
    }}>
    <ModalContent>
      <ModalHeader className="flex items-center gap-3 text-xl font-black uppercase italic tracking-tighter text-red-600">
        <UserMinus size={24} /> Terminate Access?
      </ModalHeader>
      <ModalBody>
        <p className="text-sm font-bold text-gray-400 italic leading-relaxed">
          ⚠️ Warning: You are about to revoke all system privileges for this
          user. This action is logged and permanent.
        </p>
      </ModalBody>
      <ModalFooter className="mt-4">
        <Button
          variant="flat"
          onPress={onOpenChange}
          className="rounded-xl font-bold uppercase text-[10px] tracking-widest">
          Abort
        </Button>
        <Button
          color="danger"
          onPress={onDelete}
          disabled={pending}
          className="rounded-xl bg-red-600 font-black uppercase italic tracking-widest text-xs px-6 shadow-lg shadow-red-600/20">
          {pending ? "Revoking..." : "Confirm Termination"}
        </Button>
      </ModalFooter>
    </ModalContent>
  </Modal>
);
