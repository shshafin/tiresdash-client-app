import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  loginFleetUser,
  fleetForgotPassword,
  fleetResetPassword,
  fleetChangePassword,
} from "../services/FleetAuth";
import { useUser } from "../context/user.provider";

// ✅ Login Hook
// hooks/fleetAuth.hook.ts
export const useFleetLogin = () => {
  const router = useRouter();
  const { setUser, setIsLoading } = useUser(); // User context থেকে এগুলো নাও

  return useMutation<any, Error, any>({
    mutationKey: ["FLEET_LOGIN"],
    mutationFn: async (loginData) => await loginFleetUser(loginData),
    onSuccess: async (data) => {
      toast.success("Access Granted!");
      
      // ১. প্রোভাইডারকে ম্যানুয়ালি বলো ডাটা ফেচ করতে (Optional but safe)
      setIsLoading(true);
      
      // ২. নেক্সট জেএস সার্ভার কম্পোনেন্ট রিফ্রেশ করো (যাতে মিডলওয়্যার আর কুকি সিঙ্ক হয়)
      router.refresh(); 

      // ৩. ড্যাশবোর্ডে পাঠাও
      router.push("/fleet-portal");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
// ✅ Forgot Password Hook
export const useFleetForgotPassword = () => {
  return useMutation<any, Error, { email: string }>({
    mutationKey: ["FLEET_FORGOT_PASSWORD"],
    mutationFn: async (emailData) => await fleetForgotPassword(emailData),
    onSuccess: (data) => {
      toast.success(data?.message || "Reset link sent to your email!");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

// ✅ Reset Password Hook
export const useFleetResetPassword = () => {
  const router = useRouter();
  return useMutation<any, Error, any>({
    mutationKey: ["FLEET_RESET_PASSWORD"],
    mutationFn: async (resetData) => await fleetResetPassword(resetData),
    onSuccess: () => {
      toast.success("Password reset successful. Please login.");
      router.push("/fleet-login");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};

// ✅ Change Password Hook
export const useFleetChangePassword = () => {
  return useMutation<any, Error, any>({
    mutationKey: ["FLEET_CHANGE_PASSWORD"],
    mutationFn: async (passwordData) => await fleetChangePassword(passwordData),
    onSuccess: () => {
      toast.success("Security credentials updated successfully!");
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
