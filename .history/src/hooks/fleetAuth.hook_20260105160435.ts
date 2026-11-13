import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  loginFleetUser,
  fleetForgotPassword,
  fleetResetPassword,
  fleetChangePassword,
} from "../services/FleetAuth";

// ✅ Login Hook
export const useFleetLogin = () => {
  const router = useRouter();
  return useMutation<any, Error, any>({
    mutationKey: ["FLEET_LOGIN"],
    mutationFn: async (loginData) => await loginFleetUser(loginData),
    onSuccess: () => {
      toast.success("Fleet Access Verified. Welcome back!");
      router.push("/fleet-portal");
      router.refresh();
    },
    onError: (error) => {
      toast.error(error.message || "Invalid credentials");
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
