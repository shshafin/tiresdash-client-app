"use server";

import { axiosInstance } from "@/src/lib/AxiosInstance";
import { cookies } from "next/headers";

// 🔑 Login
export const loginFleetUser = async (loginData: any): Promise<any> => {
  try {
    const { data } = await axiosInstance.post("/fleet-auth/login", loginData);

    if (data.success) {
      cookies().set("accessToken", data?.data?.accessToken);
      cookies().set("refreshToken", data?.data?.refreshToken);
    }
    return data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || "Fleet Login Failed");
  }
};

// 🔒 Change Password (তোর ব্যাকএন্ডে FleetAuth মিডলওয়্যার আছে, সো টোকেন অটোমেটিক যাবে)
export const fleetChangePassword = async (passwordData: any): Promise<any> => {
  try {
    const { data } = await axiosInstance.post(
      "/fleet-auth/change-password",
      passwordData
    );
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to change password"
    );
  }
};

// 📧 Forgot Password
export const fleetForgotPassword = async (emailData: {
  email: string;
}): Promise<any> => {
  try {
    const { data } = await axiosInstance.post(
      "/fleet-auth/forgot-password",
      emailData
    );
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to send reset email"
    );
  }
};

// 🔄 Reset Password
export const fleetResetPassword = async (resetData: any): Promise<any> => {
  try {
    const { data } = await axiosInstance.post(
      "/fleet-auth/reset-password",
      resetData
    );
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to reset password"
    );
  }
};

// 🚪 Logout
export const logoutFleetUser = async (): Promise<any> => {
  try {
    const { data } = await axiosInstance.post("/fleet-auth/logout");
    cookies().delete("accessToken");
    cookies().delete("refreshToken");
    return data;
  } catch (error: any) {
    throw new Error("Logout failed");
  }
};
