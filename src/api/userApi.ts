import type {
  CreateUserRequest,
  UpdateUserRequest,
  User,
} from "../types/auth.types";
import { apiClient } from "./apiClient";

interface GetUserResponse {
  success: boolean;
  message: string;
  data: User[];
}

interface CreateUserResponse {
  success: boolean;
  message: string;
  data: User;
}

interface UpdateUserResponse {
  success: boolean;
  message: string;
  data: User;
}

export const getUsersApi = async (): Promise<User[]> => {
  try {
    const response = await apiClient<GetUserResponse>("/users/all", {
      method: "GET",
    });
    return response.data;
  } catch (error) {
    console.error("getUsersApi error:", error);
    throw error;
  }
};

export const createUserApi = async (
  userData: CreateUserRequest,
): Promise<User> => {
  try {
    const response = await apiClient<CreateUserResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
    alert(response.message);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateUserApi = async (
  userId: string,
  userInfo: UpdateUserRequest,
): Promise<User> => {
  try {
    const response = await apiClient<UpdateUserResponse>(`/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify(userInfo),
    });
    alert(response.message);
    return response.data;
  } catch (error) {
    throw error;
  }
};
