"use server";

import { envConfig } from "@/src/config/envConfig";
import { axiosInstance } from "@/src/lib/AxiosInstance";
import { axiosInstanceClient } from "@/src/lib/AxiosInstance/axiosInstance.client";
import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { FieldValues } from "react-hook-form";

// ! Register User
export const registerUser = async (userData: FieldValues) => {
  try {
    const { data } = await axiosInstance.post("/users/create", userData);
    return data;
  } catch (error: any) {
    // 🚀 ব্যাকএন্ড থেকে আসা আসল মেসেজটা পাস করছি
    const message = error?.response?.data?.message || "Registration failed";
    throw new Error(message);
  }
};

// ! Login User
export const loginUser = async (userData: FieldValues) => {
  try {
    const { data } = await axiosInstance.post("/auth/login", userData);

    if (!data?.success) {
      throw new Error(data?.message || "Login failed");
    }

    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message ||
        error?.message ||
        "An error occurred during login."
    );
  }
};
// ! Logout User

export const logoutUser = async () => {
  try {
    // 🚀 Call API logout endpoint
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/fleet-auth/logout`, {
      method: "POST",
      credentials: "include", // so cookies are sent with request
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {}
};

// ! Get Current User
// let cachedUser: any = null; // In-memory cache

export const getCurrentUser = async () => {
  const accessToken = (await cookies()).get("accessToken")?.value;

  if (!accessToken) return null;

  const decodedToken = jwtDecode<any>(accessToken);

  // টোকেন ডিকোড করার পর যদি ইমেইল বা রোল না থাকে
  if (!decodedToken?.userEmail || !decodedToken?.role) {
    return null;
  }

  let res: any;

  try {
    // 🚀 লজিক: রোল যদি fleet_user হয় তবে ফ্লিট এন্ডপয়েন্টে যাও
    if (decodedToken.role === "fleet_user") {
      res = await axiosInstance.get("/fleet-users/profile/me");
    } else {
      // নাহলে রেগুলার ইউজার এন্ডপয়েন্টে (Admin/User)
      res = await axiosInstance.get(`/users/${decodedToken.userEmail}`);
    }

    return res?.data?.data;
  } catch (error) {
    console.error("Error fetching current user:", error);
    return null;
  }
};

export const changePassword = async (passwordData: any): Promise<any> => {
  try {
    const { data } = await axiosInstance.post(
      `/auth/change-password`,
      { ...passwordData },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return data;
  } catch (error) {
    throw new Error("Failed to change password!");
  }
};

// ! Forgot Password (এটাতেও জেনেরিক মেসেজ ছিল, ঠিক করে দিলাম)
export const forgotPassword = async (userData: FieldValues) => {
  try {
    const { data } = await axiosInstance.post(
      "/auth/forgot-password",
      userData
    );
    return data;
  } catch (error: any) {
    const message = error?.response?.data?.message || "Something went wrong";
    throw new Error(message);
  }
};

export const resetPassword = async (newPassword: string, token: string) => {
  try {
    const { data } = await axiosInstance.post(
      "/auth/reset-password",
      { newPassword },
      {
        headers: {
          Authorization: token,
        },
      }
    );
    return data;
  } catch (error: any) {
    const message =
      error?.response?.data?.message ||
      error.message ||
      "Something went wrong!";
    throw new Error(message);
  }
};
