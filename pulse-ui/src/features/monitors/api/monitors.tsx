
import { api } from "../../../lib/api";
import type {
  Site,
  MonitorDetails,
  CreateSiteData,
  HistoryResponse,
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

    getHistory: (siteId?: number, limit = 100, offset = 0) => {
      const params = new URLSearchParams({
        limit: String(limit),
        offset: String(offset),
      });

      if (siteId !== undefined) {
        params.set("site_id", String(siteId));
      }

      return api<HistoryResponse>(
        `/monitors/history?${params.toString()}`
      );
    },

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
