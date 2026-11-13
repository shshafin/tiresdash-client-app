"use client";

import React from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Tooltip } from "@heroui/tooltip";
import {
  UserCog,
  Trash2,
  Mail,
  Phone,
  Building2,
  Truck,
  CheckCircle2,
  XCircle,
  MapPin,
} from "lucide-react";
import { motion } from "framer-motion";

export const columns = [
  { name: "OPERATIVE & BUSINESS", uid: "name" },
  { name: "FLEET SIZE", uid: "numberOFvehicles" },
  { name: "CONTACT & REGION", uid: "contact" },
  { name: "VERIFICATION", uid: "isAdminApproved" },
  { name: "OPERATIONS", uid: "actions" },
];

export default function UsersTable({
  users,
  onEditOpen,
  onDeleteOpen,
  setSelectedUser,
}: any) {
  const renderCell = React.useCallback(
    (user: any, columnKey: React.Key) => {
      switch (columnKey) {
        case "name":
          return (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/10 flex items-center justify-center text-emerald-600 border border-emerald-600/20 shadow-sm">
                <Building2 size={18} />
              </div>
              <div className="flex flex-col">
                <span className="font-black italic uppercase tracking-tight text-gray-900 dark:text-white leading-none">
                  {user.firstName} {user.lastName}
                </span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-1 italic">
                  {user.buisnessName || "No Business Name"}
                </span>
              </div>
            </div>
          );

        case "numberOFvehicles":
          return (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
              <Truck
                size={14}
                className="text-gray-500"
              />
              <span className="text-sm font-black italic text-gray-700 dark:text-gray-300">
                {user.numberOFvehicles || 0}
              </span>
            </div>
          );

        case "contact":
          return (
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <Mail
                  size={12}
                  className="text-emerald-500"
                />
                <span className="text-xs font-medium">{user.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <MapPin
                  size={12}
                  className="text-orange-500"
                />
                <span className="text-[10px] font-bold uppercase tracking-tight">
                  {user.city}, {user.state}
                </span>
              </div>
            </div>
          );

        case "isAdminApproved":
          return (
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase italic tracking-widest border ${
                user.isAdminApproved
                  ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                  : "bg-rose-500/10 text-rose-600 border-rose-500/20"
              }`}>
              {user.isAdminApproved ? (
                <CheckCircle2 size={12} />
              ) : (
                <XCircle size={12} />
              )}
              {user.isAdminApproved ? "Verified" : "Pending"}
            </div>
          );

        case "actions":
          return (
            <div className="flex justify-center items-center gap-3">
              <Tooltip
                content="Edit Fleet Profile"
                closeDelay={0}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSelectedUser(user);
                    onEditOpen();
                  }}
                  className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 hover:bg-blue-600 hover:text-white transition-all">
                  <UserCog
                    size={18}
                    strokeWidth={2.5}
                  />
                </motion.button>
              </Tooltip>

              <Tooltip
                content="Revoke Access"
                color="danger"
                closeDelay={0}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSelectedUser(user);
                    onDeleteOpen();
                  }}
                  className="p-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-600 hover:text-white transition-all">
                  <Trash2
                    size={18}
                    strokeWidth={2.5}
                  />
                </motion.button>
              </Tooltip>
            </div>
          );
        default:
          return user[columnKey as keyof any];
      }
    },
    [setSelectedUser, onEditOpen, onDeleteOpen]
  );

  return (
    <div className="w-full">
      <Table
        aria-label="Fleet Operatives Table"
        shadow="none"
        classNames={{
          base: "max-w-full overflow-x-auto",
          table: "min-w-[900px]",
          thead: "bg-transparent",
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
        <TableBody items={users?.data || []}>
          {(item: any) => (
            <TableRow key={item._id}>
              {(columnKey) => (
                <TableCell>{renderCell(item, columnKey)}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
