"use client";

import React, { useRef, useState } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import {
  FileUp,
  Download,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
} from "lucide-react";
import Papa from "papaparse";
import { useBulkUploadVehicles } from "@/src/hooks/fleetVehicle.hook";

const BulkUploadModal = ({ isOpen, onOpenChange }: any) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { mutate: bulkUpload, isPending } = useBulkUploadVehicles();
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // 📝 CSV Template Download Logic
  const downloadTemplate = () => {
    const headers =
      "year,make,model,vin,licensePlate,frontTireSize,rearTireSize,note\n";
    const sampleData =
      "2024,Toyota,Camry,17_CHARACTER_VIN,TX-1234,215/55R17,215/55R17,Sample Note";
    const blob = new Blob([headers + sampleData], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fleet_upload_template.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const processFile = (file: File) => {
    if (file && file.type === "text/csv") {
      setFileName(file.name);
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results: any) => {
          bulkUpload(results.data as any[], {
            onSuccess: () => {
              onOpenChange(false);
              setFileName(null);
            },
          });
        },
      });
    } else {
      alert("Please upload a valid CSV file.");
    }
  };

  // 🖱️ Drag and Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="lg"
      className="rounded-[40px] border border-gray-100 dark:border-gray-800">
      <ModalContent className="p-4">
        <ModalHeader className="flex flex-col gap-1 p-6">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter">
            Bulk <span className="text-rose-600">Import</span>
          </h2>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">
            Fast-track your fleet enrollment
          </p>
        </ModalHeader>

        <ModalBody className="p-6">
          {/* 📥 Drag & Drop Area */}
          <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-[32px] p-12 flex flex-col items-center justify-center cursor-pointer transition-all group ${
              isDragging
                ? "border-rose-600 bg-rose-600/5 scale-[0.98]"
                : fileName
                  ? "border-green-500 bg-green-500/5"
                  : "border-gray-100 dark:border-gray-800 hover:border-rose-600 bg-gray-50 dark:bg-black/20"
            }`}>
            <div
              className={`p-5 rounded-full mb-4 shadow-xl transition-transform group-hover:scale-110 ${
                fileName
                  ? "bg-green-600 text-white"
                  : "bg-rose-600 text-white shadow-rose-600/20"
              }`}>
              {fileName ? <CheckCircle2 size={32} /> : <FileUp size={32} />}
            </div>

            <p className="text-xs font-black uppercase italic tracking-widest text-center">
              {fileName
                ? fileName
                : isDragging
                  ? "Drop Manifest Here"
                  : "Click or Drag Manifest (CSV)"}
            </p>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".csv"
              onChange={handleFileSelect}
            />
          </div>

          <div className="mt-8 space-y-4">
            {/* 📥 Download Template Card */}
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-black/40 rounded-2xl border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="text-rose-600">
                  <FileSpreadsheet size={16} />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                  Fleet Template.csv
                </p>
              </div>
              <Button
                isIconOnly
                size="sm"
                variant="flat"
                className="rounded-xl"
                onPress={downloadTemplate}>
                <Download size={14} />
              </Button>
            </div>

            <div className="flex gap-3 p-4 bg-amber-500/5 rounded-2xl border border-amber-500/10">
              <AlertTriangle
                className="text-amber-500 shrink-0"
                size={16}
              />
              <p className="text-[9px] font-bold text-amber-600 uppercase italic leading-tight tracking-wide">
                Ensure headers match: year, make, model, vin, licensePlate,
                frontTireSize, rearTireSize.
              </p>
            </div>
          </div>
        </ModalBody>

        <ModalFooter className="p-6">
          <Button
            variant="light"
            className="font-bold uppercase italic text-[10px]"
            onPress={() => onOpenChange(false)}>
            Close
          </Button>
          {isPending && (
            <Button
              isLoading
              color="danger"
              variant="flat"
              className="font-black uppercase italic text-[10px]">
              Processing Manifest...
            </Button>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default BulkUploadModal;
