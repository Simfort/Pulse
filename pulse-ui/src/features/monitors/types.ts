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
