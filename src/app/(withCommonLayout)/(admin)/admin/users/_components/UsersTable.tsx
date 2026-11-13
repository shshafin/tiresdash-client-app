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
import { UserCog, Trash2, Mail, Phone, MapPin, Shield } from "lucide-react";
import { motion } from "framer-motion";

export const columns = [
  { name: "PERSONNEL", uid: "name" },
  { name: "CONTACT INFO", uid: "contact" },
  { name: "LOCATION", uid: "location" },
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
              <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-600 font-black italic border border-blue-600/20 shadow-sm">
                {user.firstName[0]}
                {user.lastName[0]}
              </div>
              <div className="flex flex-col">
                <span className="font-black italic uppercase tracking-tight text-gray-900 dark:text-white leading-none">
                  {user.firstName} {user.lastName}
                </span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  ID: {user._id.slice(-6).toUpperCase()}
                </span>
              </div>
            </div>
          );
        case "contact":
          return (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                <Mail
                  size={12}
                  className="text-blue-500"
                />
                <span className="text-xs font-medium">{user.email}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500">
                <Phone
                  size={12}
                  className="text-orange-600"
                />
                <span className="text-[11px] font-bold">{user.phone}</span>
              </div>
            </div>
          );
        case "location":
          return (
            <div className="flex flex-col">
              <div className="flex items-center gap-2 text-gray-500">
                <MapPin
                  size={12}
                  className="text-rose-500"
                />
                <span className="text-xs font-medium truncate max-w-[150px]">
                  {user.addressLine1}
                </span>
              </div>
              <span className="text-[10px] text-gray-400 ml-5">
                {user.addressLine2 || "N/A"}
              </span>
            </div>
          );
        case "actions":
          return (
            <div className="flex justify-center items-center gap-3">
              <Tooltip
                content="Edit Profile"
                closeDelay={0}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSelectedUser(user);
                    onEditOpen();
                  }}
                  className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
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
                  className="p-2.5 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-600 hover:text-white transition-all shadow-sm">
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
        aria-label="Tiresdash Personnel Table"
        shadow="none"
        classNames={{
          base: "max-w-full overflow-x-auto",
          table: "min-w-[800px]",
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
