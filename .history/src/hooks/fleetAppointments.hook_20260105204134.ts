import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  createFleetAppointment,
  getMyFleetAppointments,
  getSingleFleetAppointment,
  updateAppointmentStatus,
  deleteFleetAppointment,
} from "../services/fleet-Appointment";

// 🔍 সব অ্যাপয়েন্টমেন্ট ফেচ করার হুক (ইউজারের জন্য)
export const useGetMyAppointments = (params?: any) => {
  return useQuery({
    queryKey: ["MY_FLEET_APPOINTMENTS", params],
    queryFn: () => getMyFleetAppointments(params),
  });
};

// ➕ নতুন অ্যাপয়েন্টমেন্ট ক্রিয়েট করার হুক
export const useCreateFleetAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["CREATE_FLEET_APPOINTMENT"],
    mutationFn: (formData: FormData) => createFleetAppointment(formData),
    onSuccess: () => {
      // ✅ লিস্ট রিফ্রেশ করবে
      queryClient.invalidateQueries({ queryKey: ["MY_FLEET_APPOINTMENTS"] });
      toast.success("Appointment manifest created successfully!");
    },
    onError: (error: any) => {
      toast.error(error.message || "Failed to book appointment.");
    },
  });
};

// 📄 সিঙ্গেল অ্যাপয়েন্টমেন্ট দেখার হুক
export const useGetSingleAppointment = (id: string) => {
  return useQuery({
    queryKey: ["FLEET_APPOINTMENT", id],
    queryFn: () => getSingleFleetAppointment(id),
    enabled: !!id,
  });
};

// 🔄 স্ট্যাটাস আপডেট করার হুক
export const useUpdateAppointmentStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["UPDATE_STATUS"],
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      updateAppointmentStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["MY_FLEET_APPOINTMENTS"] });
      toast.success("Status updated!");
    },
  });
};

// 🗑️ অ্যাপয়েন্টমেন্ট ডিলিট করার হুক
export const useDeleteAppointment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["DELETE_APPOINTMENT"],
    mutationFn: (id: string) => deleteFleetAppointment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["MY_FLEET_APPOINTMENTS"] });
      toast.success("Appointment removed.");
    },
  });
};
