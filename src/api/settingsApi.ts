import { Settings, BusinessProfileRequest } from "../types/settings.type";
import { apiClient } from "./apiClient";

interface SettingsResponse {
  success: boolean;
  message: string;
  data: Settings;
}

export const fetchSettingsApi = async (): Promise<Settings> => {
  try {
    const response = await apiClient<SettingsResponse>("/settings/profile", {
      method: "GET",
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch settings");
  }
};

export const createSettingsApi = async (
  settings: BusinessProfileRequest,
): Promise<Settings> => {
  try {
    const response = await apiClient<SettingsResponse>("/settings/profile", {
      method: "POST",
      body: JSON.stringify(settings),
    });
    return response.data;
  } catch (error) {
    throw new Error("Failed to create settings");
  }
};
