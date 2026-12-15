export interface Site {
  id: number;
  title: string;
  url: string;
  created_at: string;
}

export interface MonitorData {
  latency: number;
  bytes_length: number;
  content_length: number;
  start_time: string;
  status_code: number;
}

export interface MonitorDetails {
  site: Site;
  monitor: MonitorData;
}

export interface CreateSiteData {
  title: string;
  url: string;
}

export type MonitorStatus = "up" | "down" | "paused";

export interface MonitorDetailsResponse {
  message?: string;
  error?: string;
  data: MonitorDetails;
}

export interface HistoryMonitor {
  id: number;
  site_id: number;
  latency: number;
  bytes_length: number;
  status_code: number;
  is_up: boolean;
  created_at: string;
}

export interface HistoryResponse {
  message: string;
  data: HistoryMonitor[];
}
