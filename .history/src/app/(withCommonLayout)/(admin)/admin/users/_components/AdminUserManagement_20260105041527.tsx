"use client";

import { useEffect, useState } from "react";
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
  Users as UsersIcon,
  ShieldCheck,
  UserMinus,
  UserCog,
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
  const { handleSubmit, reset } = methods;

  // 🏎️ Mutation with Forced Sync
  const { mutate: handleCreateUser, isPending: createUserPending } =
    useCreateUser({
      onSuccess: async () => {
        // ১. ক্যাশ ইনভ্যালিড করো এবং রি-ফেচ শেষ না হওয়া পর্যন্ত ওয়েট করো
        await queryClient.invalidateQueries({ queryKey: ["GET_USERS"] });

        // ২. অনেক সময় সরাসরি রি-ফেচও কল করা লাগে
        // refetch(); // যদি useGetUsers থেকে refetch টা বের করে নাও

        toast.success("New operative recruited!");
        reset(); // ফর্ম ক্লিন করো
        onClose(); // মোডাল বন্ধ করো
      },
      onError: (error: any) => {
        toast.error("Deployment failed: " + error.message);
      },
    });

  const { mutate: handleUpdateUser, isPending: updateUserPending } =
    useUpdateUser({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_USERS"] });
        toast.success("User profile recalibrated!");
        reset();
        setSelectedUser(null);
        onEditClose();
      },
      id: selectedUser?._id,
    });

  const { mutate: handleDeleteUser, isPending: deleteUserPending } =
    useDeleteUser({
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["GET_USERS"] });
        toast.error("User access revoked.");
        setSelectedUser(null);
        onDeleteClose();
      },
      id: selectedUser?._id,
    });

  const { data: users, isLoading, isError } = useGetUsers();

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
        <div className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden transition-all hover:shadow-blue-500/5">
          <UsersTable
            users={users}
            onEditOpen={onEditOpen}
            onDeleteOpen={onDeleteOpen}
            setSelectedUser={setSelectedUser}
          />
        </div>
      )}

      {/* Modals */}
      <AddUserModal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        methods={methods}
        onSubmit={onSubmit}
        pending={createUserPending}
      />

      <EditUserModal
        isOpen={isEditOpen}
        onOpenChange={onEditOpenChange}
        methods={methods}
        onSubmit={onEditSubmit}
        pending={updateUserPending}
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
