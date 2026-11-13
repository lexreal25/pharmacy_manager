import { apiClient } from "./apiClient";
import { LoginCredentials, LoginResponse, User, VerifyTokenResponse } from "../types/auth.types";

export const loginUser = (
  crendentials: LoginCredentials,
): Promise<LoginResponse> => {
  return apiClient<LoginResponse>("/auth/login", {
    method: "POST",
    body: JSON.stringify(crendentials),
  });
};

export const registerUser = <T>(userData: T): Promise<User> => {
  return apiClient<User>("/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
};

export const verifyTokenApi = (): Promise<VerifyTokenResponse> => {
  return apiClient<VerifyTokenResponse>("/auth/verifyToken", {
    method: "GET",
    credentials:'include'
  });
};

export const logOutUser = async (): Promise<void> => {
  try {
    await apiClient("/auth/logout", {
      method: "POST",
    });
  } finally {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }
};


export const getCurrentUser = async():Promise<User>  => {
  return await apiClient<User>("auth/user",{
    method:"GET"
  })
};