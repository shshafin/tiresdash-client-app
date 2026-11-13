"use server";

import { axiosInstance } from "@/src/lib/AxiosInstance";

// ✅ সব গাড়ি নিয়ে আসা (Pagination & Search সহ)
export const getMyFleet = async (query: Record<string, any> = {}) => {
  const params = new URLSearchParams(query);
  const { data } = await axiosInstance.get(
    `/fleet-vehicles?${params.toString()}`
  );
  return data;
};

// ✅ একটি নির্দিষ্ট গাড়ির ডাটা আনা
export const getSingleVehicle = async (id: string) => {
  const { data } = await axiosInstance.get(`/fleet-vehicles/${id}`);
  return data;
};

// ✅ নতুন গাড়ি অ্যাড করা
export const addFleetVehicle = async (vehicleData: any) => {
  const { data } = await axiosInstance.post("/fleet-vehicles", vehicleData);
  return data;
};

// ✅ গাড়ি আপডেট করা
export const updateFleetVehicle = async (id: string, updatedData: any) => {
  const { data } = await axiosInstance.patch(
    `/fleet-vehicles/${id}`,
    updatedData
  );
  return data;
};

// ✅ গাড়ি ডিলিট করা
export const deleteFleetVehicle = async (id: string) => {
  const { data } = await axiosInstance.delete(`/fleet-vehicles/${id}`);
  return data;
};

// ✅ বাল্ক আপলোড (CSV ডাটা অ্যারে হিসেবে পাঠানো হবে)
export const bulkUploadVehicles = async (vehicles: any[]) => {
  const { data } = await axiosInstance.post("/fleet-vehicles/bulk-upload", {
    vehicles,
  });
  return data;
};
