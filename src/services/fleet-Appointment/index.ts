"use server";

import { axiosInstance } from "@/src/lib/AxiosInstance";

// ✅ ১. অ্যাপয়েন্টমেন্ট তৈরি (Multipart for files)
export const createFleetAppointment = async (
  formData: FormData
): Promise<any> => {
  try {
    const { data } = await axiosInstance.post(
      "/fleet-appointments/create",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to create appointment"
    );
  }
};

// ✅ ২. অ্যাডমিনের জন্য সব অ্যাপয়েন্টমেন্ট দেখা (Filters & Pagination)
export const getAllFleetAppointments = async (params?: any): Promise<any> => {
  try {
    const { data } = await axiosInstance.get("/fleet-appointments", { params });
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to fetch all appointments"
    );
  }
};

// ✅ ৩. ফ্লিট ইউজারের নিজের অ্যাপয়েন্টমেন্ট দেখা
export const getMyFleetAppointments = async (params?: any): Promise<any> => {
  try {
    const { data } = await axiosInstance.get(
      "/fleet-appointments/my-appointments",
      { params }
    );
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to fetch your appointments"
    );
  }
};

// ✅ ৪. সিঙ্গেল অ্যাপয়েন্টমেন্ট ডিটেইলস
export const getSingleFleetAppointment = async (id: string): Promise<any> => {
  try {
    const { data } = await axiosInstance.get(`/fleet-appointments/${id}`);
    return data;
  } catch (error: any) {
    throw new Error("Failed to fetch appointment details");
  }
};

// ✅ ৫. স্ট্যাটাস আপডেট (Admin Only)
export const updateAppointmentStatus = async (
  id: string,
  status: string
): Promise<any> => {
  try {
    const { data } = await axiosInstance.patch(
      `/fleet-appointments/${id}/status`,
      { status }
    );
    return data;
  } catch (error: any) {
    throw new Error("Failed to update status");
  }
};

// ✅ ৬. ফ্লিট রেফারেন্স (Contact Info) আপডেট
// যেহেতু তোর ব্যাকএন্ডে জেনারেল 'updateFleetAppointment' আছে, আমরা সেটিই ইউজ করছি
export const updateFleetAppointmentDetails = async (
  id: string,
  payload: any
): Promise<any> => {
  try {
    const { data } = await axiosInstance.patch(
      `/fleet-appointments/${id}`,
      payload
    );
    return data;
  } catch (error: any) {
    throw new Error("Failed to update manifest details");
  }
};

// ✅ ৭. অ্যাপয়েন্টমেন্ট ডিলিট
export const deleteFleetAppointment = async (id: string): Promise<any> => {
  try {
    const { data } = await axiosInstance.delete(`/fleet-appointments/${id}`);
    return data;
  } catch (error: any) {
    throw new Error("Failed to delete appointment");
  }
};
