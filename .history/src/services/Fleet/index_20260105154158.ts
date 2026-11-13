"use server";

import { axiosInstance } from "@/src/lib/AxiosInstance";

// ✅ ফ্লিট ইউজার রেজিস্ট্রেশন (তোর ব্যাকএন্ড রাউট /register অনুযায়ী)
export const registerFleetUser = async (fleetData: any): Promise<any> => {
  try {
    const { data } = await axiosInstance.post(
      "/fleet-users/register",
      fleetData,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    return data;
  } catch (error: any) {
    // ব্যাকএন্ডের এরর মেসেজটা থ্রো করছি যাতে টোস্টে দেখা যায়
    throw new Error(
      error?.response?.data?.message || "Failed to register fleet user"
    );
  }
};

// ✅ লগইন করা ফ্লিট ইউজারের নিজের প্রোফাইল (তোর ব্যাকএন্ড রাউট /profile/me অনুযায়ী)
export const getMyFleetProfile = async (): Promise<any> => {
  try {
    const { data } = await axiosInstance.get("/fleet-users/profile/me");
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to fetch fleet profile"
    );
  }
};

export const deleteFleetUser = async (id: string): Promise<any> => {
  try {
    const { data } = await axiosInstance.delete(`/fleet-users/${id}`);
    return data;
  } catch (error) {
    throw new Error("Failed to delete fleet user");
  }
};

export const updateFleetUser = async (
  id: string,
  userData: any
): Promise<any> => {
  try {
    const { data } = await axiosInstance.patch(`/fleet-users/${id}`, userData, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    return data;
  } catch (error) {
    throw new Error("Failed to update fleet user");
  }
};

export const getFleetUsers = async () => {
  try {
    const { data } = await axiosInstance.get("/fleet-users");

    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getSingleFleetUsers = async (id: string): Promise<any> => {
  try {
    const { data } = await axiosInstance.get(`/fleet-users/${id}`);

    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
