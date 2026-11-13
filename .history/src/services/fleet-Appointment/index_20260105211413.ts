"use server";

import { axiosInstance } from "@/src/lib/AxiosInstance";

// ✅ Create fleet appointment (Multi-vehicle)
export const createFleetAppointment = async (
  formData: FormData
): Promise<any> => {
  try {
    const { data } = await axiosInstance.post(
      "/fleet-appointments/create",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || "Failed to create appointment"
    );
  }
};

// ✅ Get My Appointments (Fleet User Specific)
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

// ✅ Get Single Appointment
export const getSingleFleetAppointment = async (id: string): Promise<any> => {
  try {
    const { data } = await axiosInstance.get(`/fleet-appointments/${id}`);
    return data;
  } catch (error: any) {
    throw new Error("Failed to fetch appointment details");
  }
};

// ✅ Update Appointment Status (Admin)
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

// ✅ Delete Appointment
export const deleteFleetAppointment = async (id: string): Promise<any> => {
  try {
    const { data } = await axiosInstance.delete(`/fleet-appointments/${id}`);
    return data;
  } catch (error: any) {
    throw new Error("Failed to delete appointment");
  }
};
