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
import Image from "next/image";
import { envConfig } from "@/src/config/envConfig";
import {
  Eye,
  Edit3,
  Trash2,
  Calendar,
  ShieldCheck,
  DollarSign,
  Disc,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export const columns = [
  { name: "ALLOY SPECS", uid: "name" },
  { name: "YEAR", uid: "year" },
  { name: "BRAND", uid: "brand" },
  { name: "PRICE", uid: "price" },
  { name: "OPERATIONS", uid: "actions" },
];

export default function WheelsTable({
  wheels,
  setSelectedWheel,
  onDeleteOpen,
}: any) {
  const router = useRouter();

  const renderCell = React.useCallback(
    (wheel: any, columnKey: React.Key) => {
      switch (columnKey) {
        case "name":
          return (
            <div className="flex items-center gap-4">
              {/* Image Section with Indigo Border on Hover */}
              <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 group-hover:border-indigo-500/50 transition-colors shadow-sm">
                {wheel.images && wheel.images.length > 0 ? (
                  <Image
                    src={`${envConfig.base_url}${wheel.images[0]}`}
                    alt={wheel.name}
                    fill
                    className="object-cover scale-110 group-hover:scale-125 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-[10px] text-gray-400 font-black uppercase italic">
                    No Pic
                  </div>
                )}
              </div>
              {/* Name and Technical SKU */}
              <div className="flex flex-col">
                <span className="font-black italic uppercase tracking-tighter text-gray-900 dark:text-white text-sm leading-tight group-hover:text-indigo-600 transition-colors">
                  {wheel.name}
                </span>
                <div className="flex items-center gap-1.5 mt-1">
                  <Disc
                    size={10}
                    className="text-indigo-500"
                  />
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    REF: {wheel._id.slice(-8).toUpperCase()}
                  </span>
                </div>
              </div>
            </div>
          );

        case "year":
          return (
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 font-bold italic">
              <Calendar
                size={14}
                className="text-indigo-500"
              />
              <span className="text-sm">{wheel?.year?.year || "N/A"}</span>
            </div>
          );

        case "brand":
          return (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600/10 text-indigo-600 border border-indigo-600/20 shadow-sm">
              <ShieldCheck size={12} />
              <span className="text-[10px] font-black uppercase italic tracking-wider">
                {wheel?.brand?.name || "Premium"}
              </span>
            </div>
          );

        case "price":
          return (
            <div className="flex items-center font-black italic text-gray-900 dark:text-white">
              <DollarSign
                size={14}
                className="text-emerald-500"
              />
              <span className="text-lg tracking-tighter">
                {wheel.price.toFixed(2)}
              </span>
            </div>
          );

        case "actions":
          return (
            <div className="flex justify-center items-center gap-3">
              <Tooltip
                content="Quick View"
                closeDelay={0}
                color="primary">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSelectedWheel(wheel);
                    router.push(`/admin/wheel/${wheel._id}`);
                  }}
                  className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                  <Eye
                    size={18}
                    strokeWidth={2.5}
                  />
                </motion.button>
              </Tooltip>

              <Tooltip
                content="Modify Specs"
                closeDelay={0}
                color="secondary">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() =>
                    router.push(`/admin/wheel/update/${wheel._id}`)
                  }
                  className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                  <Edit3
                    size={18}
                    strokeWidth={2.5}
                  />
                </motion.button>
              </Tooltip>

              <Tooltip
                content="Scrap Unit"
                color="danger"
                closeDelay={0}>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSelectedWheel(wheel);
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
          return wheel[columnKey as keyof any];
      }
    },
    [router, setSelectedWheel, onDeleteOpen]
  );

  return (
    <div className="w-full">
      <Table
        aria-label="Wheels Inventory Grid"
        shadow="none"
        classNames={{
          base: "max-w-full overflow-x-auto",
          table: "min-w-[850px]",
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
        <TableBody items={wheels?.data || []}>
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
