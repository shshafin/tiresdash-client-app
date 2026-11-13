import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  deleteFleetUser,
  getFleetUsers,
  getSingleFleetUsers,
  updateFleetUser,
  registerFleetUser, // ✅ নতুন ইম্পোর্ট
  getMyFleetProfile, // ✅ নতুন ইম্পোর্ট
} from "../services/Fleet";

// ✅ ফ্লিট ইউজার রেজিস্ট্রেশন হুক
export const useFleetRegistration = () => {
  return useMutation<any, Error, any>({
    mutationKey: ["REGISTER_FLEET_USER"],
    mutationFn: async (fleetData) => await registerFleetUser(fleetData),
    onSuccess: () => {
      toast.success(
        "Fleet application submitted! Please wait for admin approval."
      );
    },
    onError: (error) => {
      toast.error(
        error.message || "Registration failed. Please check your data."
      );
    },
  });
};

// ✅ লগইন করা ফ্লিট ইউজারের নিজের প্রোফাইল হুক
export const useGetMyFleetProfile = () => {
  return useQuery({
    queryKey: ["GET_MY_FLEET_PROFILE"],
    queryFn: async () => await getMyFleetProfile(),
  });
};

export const useDeleteFleetUser = ({ onSuccess, id }: any) => {
  const queryClient = useQueryClient();
  return useMutation<any, Error, void>({
    mutationKey: ["DELETE_FLEET_USER"],
    mutationFn: async () => await deleteFleetUser(id),
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GET_FLEET_USERS"] });
      if (onSuccess) onSuccess();
    },
  });
};

export const useGetFleetUsers = () => {
  return useQuery({
    queryKey: ["GET_FLEET_USERS"],
    queryFn: async () => await getFleetUsers(),
  });
};

export const useGetFleetUser = (id: string) => {
  return useQuery({
    queryKey: ["GET_FLEET_USER", id],
    queryFn: async () => await getSingleFleetUsers(id),
    enabled: !!id, // ID থাকলেই কেবল কল হবে
  });
};

export const useUpdateFleetUser = ({ onSuccess, id }: any) => {
  const queryClient = useQueryClient();
  return useMutation<any, Error, any>({
    mutationKey: ["UPDATE_FLEET_USER"],
    mutationFn: async (userData) => await updateFleetUser(id, userData),
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["GET_FLEET_USERS"] });
      queryClient.invalidateQueries({ queryKey: ["GET_FLEET_USER", id] });
      if (onSuccess) onSuccess();
    },
  });
};
