import { UpdateUserPayload, UserProfileResponse } from "@/interfaces/user";
import { userQueries } from "@/react-queries/user";
import { axiosInstance } from "@/services/api-client";

export const getUserProFile = async (
  accessToken?: string
): Promise<UserProfileResponse> => {
  const response = await axiosInstance.get(
    userQueries.getUserProfile.endpoint,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  return response.data;
};

export const updateUser = async (
  id: string,
  data: UpdateUserPayload
): Promise<UserProfileResponse> => {
  const response = await axiosInstance.put(
    userQueries.updateUser.endpoint.replace(":id", id),
    data
  );
  return response.data;
};

export const deleteUser = async (id: string) => {
  const response = await axiosInstance.delete(
    userQueries.deleteUser.endpoint.replace(":id", id)
  );
  return response.data;
};

export const verifyUserEmail = async (email: string) => {
  const response = await axiosInstance.put(
    userQueries.verifyUserEmail.endpoint.replace(":email", email)
  );
  return response.data;
};

export const sendUserPhoneOtp = async (phone: string) => {
  const response = await axiosInstance.put(
    userQueries.sendUserPhoneOtp.endpoint.replace(":phone", phone)
  );
  return response.data;
};

export const verifyUserEmailOtp = async (
  email: string,
  otp: string
): Promise<UserProfileResponse> => {
  const response = await axiosInstance.put(
    userQueries.verifyUserEmailOtp.endpoint
      .replace(":email", email)
      .replace(":otp", otp)
  );
  return response.data;
};

export const verifyUserPhoneOtp = async (
  phoneNo: string,
  otp: string
): Promise<UserProfileResponse> => {
  const response = await axiosInstance.post(
    userQueries.verifyUserPhoneOtp.endpoint,
    {
      phoneNo,
      otp,
    }
  );
  return response.data;
};

export const sendPhoneOtp = async (phoneNo: string) => {
  const response = await axiosInstance.post(userQueries.sendPhoneOtp.endpoint, {
    phoneNo,
  });
  return response.data;
};
export const sendEmailOtp = async (email: string) => {
  const response = await axiosInstance.post(userQueries.sendPhoneOtp.endpoint, {
    email,
  });
  return response.data;
};
