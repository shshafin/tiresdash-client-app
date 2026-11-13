import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  addFleetVehicle,
  deleteFleetVehicle,
  getMyFleet,
} from "../services/Fleet-Vehicle";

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
      // 🚀 সব ধরণের 'MY_FLEET' কী-ওয়ালা ডাটা রিফ্রেশ করবে (সার্চ থাকলেও হবে)
      queryClient.refetchQueries({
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

// ... বাকি হুকগুলো আগের মতোই থাকবে
