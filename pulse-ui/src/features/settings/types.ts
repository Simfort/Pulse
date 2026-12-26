
export interface MonitoringSettings {
  checkInterval: number;
  requestTimeout: number;
}

export const DEFAULT_SETTINGS: MonitoringSettings = {
  checkInterval: 30,
  requestTimeout: 10,
};

export const CHECK_INTERVAL_OPTIONS = [15, 30, 60, 120, 300];

export const REQUEST_TIMEOUT_OPTIONS = [5, 10, 15, 20, 30];
