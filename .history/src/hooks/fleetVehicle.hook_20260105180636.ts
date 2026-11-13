import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  addFleetVehicle,
  deleteFleetVehicle,
  getMyFleet,
  updateFleetVehicle,
  bulkUploadVehicles,
} from "../services/Fleet-Vehicle";

// ✅ গাড়িগুলো ফেচ করার হুক
export const useGetMyFleet = (query?: Record<string, any>) => {
  return useQuery({
    queryKey: ["MY_FLEET", query],
    queryFn: () => getMyFleet(query),
  });
};

export const useAddVehicle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["ADD_VEHICLE"],
    mutationFn: (data: any) => addFleetVehicle(data),
    onSuccess: () => {
      // 🚀 সব ধরণের MY_FLEET ডাটা (সার্চ থাকুক বা না থাকুক) রিফ্রেশ করবে
      queryClient.invalidateQueries({
        queryKey: ["MY_FLEET"],
        exact: false,
      });
      toast.success("Vehicle added to your fleet manifest!");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to add vehicle.");
    },
  });
};

// ✅ গাড়ি আপডেট করার হুক
export const useUpdateVehicle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["UPDATE_VEHICLE"],
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      updateFleetVehicle(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["MY_FLEET"] });
      toast.success("Vehicle updated successfully.");
    },
    onError: (error: any) => {
      toast.error(error.message || "Update failed.");
    },
  });
};

// ✅ গাড়ি ডিলিট করার হুক
export const useDeleteVehicle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["DELETE_VEHICLE"],
    mutationFn: (id: string) => deleteFleetVehicle(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["MY_FLEET"] });
      toast.success("Vehicle removed from fleet.");
    },
    onError: (error: any) => {
      toast.error(error.message || "Delete failed.");
    },
  });
};

// ✅ বাল্ক আপলোড হুক
export const useBulkUploadVehicles = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["BULK_UPLOAD"],
    mutationFn: (vehicles: any[]) => bulkUploadVehicles(vehicles),
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ["MY_FLEET"] });
      toast.success(
        `${data?.data?.length || "Vehicles"} uploaded successfully!`
      );
    },
    onError: (error: any) => {
      toast.error(error.message || "Bulk upload failed.");
    },
  });
};
