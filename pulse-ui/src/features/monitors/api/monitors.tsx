import { api } from "../../../lib/api";
import type {
  Site,
  MonitorDetails,
  CreateSiteData,
} from "../types.ts";

interface ApiResponse<T> {
  message: string;
  data: T;
}



export const monitorsApi = {
  getAll: () =>
    api<ApiResponse<Site[]>>("/monitors/?limit=100"),

  getById: (id: number) =>
    api<ApiResponse<MonitorDetails>>(`/monitors/${id}`),

  create: (data: CreateSiteData) =>
    api<ApiResponse<{ id: number }>>("/monitors/", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  delete: (id: number) =>
    api<ApiResponse<{ id: number }>>(`/monitors/${id}`, {
      method: "DELETE",
    }),
};
