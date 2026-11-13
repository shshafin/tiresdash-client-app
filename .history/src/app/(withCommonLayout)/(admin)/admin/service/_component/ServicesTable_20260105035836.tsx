"use client";

import { IService } from "@/src/types";
import { Button } from "@heroui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from "@heroui/table";
import { Edit3, Trash2, DollarSign, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface ServicesTableProps {
  services: {
    data: IService[];
  };
  onEditOpen: () => void;
  onDeleteOpen: () => void;
  setSelectedService: (service: IService) => void;
}

export default function ServicesTable({
  services,
  onEditOpen,
  onDeleteOpen,
  setSelectedService,
}: ServicesTableProps) {
  return (
    <div className="w-full">
      <Table
        aria-label="Tiresdash Service Catalog"
        shadow="none"
        classNames={{
          base: "max-w-full overflow-x-auto",
          table: "min-w-[600px]",
          thead: "bg-transparent",
          th: "bg-gray-50/50 dark:bg-gray-900/50 text-gray-400 font-black uppercase italic tracking-widest text-[10px] py-5 border-b border-gray-100 dark:border-gray-800",
          td: "py-4 font-medium text-sm group-hover:bg-gray-50 dark:group-hover:bg-gray-900/40 transition-colors",
          tr: "group border-b border-gray-50 dark:border-gray-800/50 last:border-0",
        }}>
        <TableHeader>
          <TableColumn>Engine Service</TableColumn>
          <TableColumn>Technical Title</TableColumn>
          <TableColumn>Performance Cost</TableColumn>
          <TableColumn align="center">Operations</TableColumn>
        </TableHeader>
        <TableBody>
          {services.data.map((service: IService) => (
            <TableRow key={service._id}>
              {/* Service Name with Icon */}
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-orange-600/10 text-orange-600">
                    <Zap
                      size={14}
                      className="fill-orange-600"
                    />
                  </div>
                  <span className="font-bold italic uppercase tracking-tight text-gray-900 dark:text-gray-100">
                    {service.serviceName}
                  </span>
                </div>
              </TableCell>

              {/* Service Title */}
              <TableCell>
                <span className="text-gray-500 dark:text-gray-400 italic">
                  {service.serviceTitle}
                </span>
              </TableCell>

              {/* Price with Badge Look */}
              <TableCell>
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 font-black italic">
                  <DollarSign size={14} />
                  <span>{service.servicePrice.toFixed(2)}</span>
                </div>
              </TableCell>

              {/* Modern Action Buttons */}
              <TableCell>
                <div className="flex items-center justify-center gap-3">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}>
                    <Button
                      size="sm"
                      variant="flat"
                      isIconOnly
                      className="bg-blue-500/10 text-blue-500 hover:bg-blue-500 hover:text-white transition-all rounded-xl"
                      onPress={() => {
                        setSelectedService(service);
                        onEditOpen();
                      }}>
                      <Edit3
                        size={16}
                        strokeWidth={2.5}
                      />
                    </Button>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}>
                    <Button
                      size="sm"
                      variant="flat"
                      isIconOnly
                      className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-xl"
                      onPress={() => {
                        setSelectedService(service);
                        onDeleteOpen();
                      }}>
                      <Trash2
                        size={16}
                        strokeWidth={2.5}
                      />
                    </Button>
                  </motion.div>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
